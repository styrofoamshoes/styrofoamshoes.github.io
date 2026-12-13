/* ThesisSpreads: Bundle Space booklet drawings for the landing deck. window.ThesisSpreads.createSpreadDeck(THREE, opts) */
(function(){
var impl = null, bound = null;
function load(__HOST_THREE__){
var __TS=(()=>{var Yi=Object.create;var tA=Object.defineProperty;var mi=Object.getOwnPropertyDescriptor;var ui=Object.getOwnPropertyNames;var Ri=Object.getPrototypeOf,Gi=Object.prototype.hasOwnProperty;var si=(K,i)=>()=>{try{return i||K((i={exports:{}}).exports,i),i.exports}catch(A){throw i=0,A}},Ii=(K,i)=>{for(var A in i)tA(K,A,{get:i[A],enumerable:!0})},Ei=(K,i,A,E)=>{if(i&&typeof i=="object"||typeof i=="function")for(let l of ui(i))!Gi.call(K,l)&&l!==A&&tA(K,l,{get:()=>i[l],enumerable:!(E=mi(i,l))||E.enumerable});return K};var IA=(K,i,A)=>(A=K!=null?Yi(Ri(K)):{},Ei(i||!K||!K.__esModule?tA(A,"default",{value:K,enumerable:!0}):A,K)),hi=K=>Ei(tA({},"__esModule",{value:!0}),K);var YA=si((Zi,li)=>{li.exports=__HOST_THREE__});var ei={};Ii(ei,{createSpreadDeck:()=>gi});var R=IA(YA());var X=IA(YA(),1);var j=IA(YA(),1),ci=new j.Box3,pA=new j.Vector3,iA=class extends j.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let i=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],A=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],E=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(E),this.setAttribute("position",new j.Float32BufferAttribute(i,3)),this.setAttribute("uv",new j.Float32BufferAttribute(A,2))}applyMatrix4(i){let A=this.attributes.instanceStart,E=this.attributes.instanceEnd;return A!==void 0&&(A.applyMatrix4(i),E.applyMatrix4(i),A.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(i){let A;i instanceof Float32Array?A=i:Array.isArray(i)&&(A=new Float32Array(i));let E=new j.InstancedInterleavedBuffer(A,6,1);return this.setAttribute("instanceStart",new j.InterleavedBufferAttribute(E,3,0)),this.setAttribute("instanceEnd",new j.InterleavedBufferAttribute(E,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(i){let A;i instanceof Float32Array?A=i:Array.isArray(i)&&(A=new Float32Array(i));let E=new j.InstancedInterleavedBuffer(A,6,1);return this.setAttribute("instanceColorStart",new j.InterleavedBufferAttribute(E,3,0)),this.setAttribute("instanceColorEnd",new j.InterleavedBufferAttribute(E,3,3)),this}fromWireframeGeometry(i){return this.setPositions(i.attributes.position.array),this}fromEdgesGeometry(i){return this.setPositions(i.attributes.position.array),this}fromMesh(i){return this.fromWireframeGeometry(new j.WireframeGeometry(i.geometry)),this}fromLineSegments(i){let A=i.geometry;return this.setPositions(A.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new j.Box3);let i=this.attributes.instanceStart,A=this.attributes.instanceEnd;i!==void 0&&A!==void 0&&(this.boundingBox.setFromBufferAttribute(i),ci.setFromBufferAttribute(A),this.boundingBox.union(ci))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new j.Sphere),this.boundingBox===null&&this.computeBoundingBox();let i=this.attributes.instanceStart,A=this.attributes.instanceEnd;if(i!==void 0&&A!==void 0){let E=this.boundingSphere.center;this.boundingBox.getCenter(E);let l=0;for(let c=0,w=i.count;c<w;c++)pA.fromBufferAttribute(i,c),l=Math.max(l,E.distanceToSquared(pA)),pA.fromBufferAttribute(A,c),l=Math.max(l,E.distanceToSquared(pA));this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var P=IA(YA(),1);P.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new P.Vector2},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};P.ShaderLib.line={uniforms:P.UniformsUtils.merge([P.UniformsLib.common,P.UniformsLib.fog,P.UniformsLib.line]),vertexShader:`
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
		`};var DA=class extends P.ShaderMaterial{constructor(i){super({type:"LineMaterial",uniforms:P.UniformsUtils.clone(P.ShaderLib.line.uniforms),vertexShader:P.ShaderLib.line.vertexShader,fragmentShader:P.ShaderLib.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(i)}get color(){return this.uniforms.diffuse.value}set color(i){this.uniforms.diffuse.value=i}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(i){i===!0!==this.worldUnits&&(this.needsUpdate=!0),i===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(i){this.uniforms.linewidth&&(this.uniforms.linewidth.value=i)}get dashed(){return"USE_DASH"in this.defines}set dashed(i){i===!0!==this.dashed&&(this.needsUpdate=!0),i===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(i){this.uniforms.dashScale.value=i}get dashSize(){return this.uniforms.dashSize.value}set dashSize(i){this.uniforms.dashSize.value=i}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(i){this.uniforms.dashOffset.value=i}get gapSize(){return this.uniforms.gapSize.value}set gapSize(i){this.uniforms.gapSize.value=i}get opacity(){return this.uniforms.opacity.value}set opacity(i){this.uniforms&&(this.uniforms.opacity.value=i)}get resolution(){return this.uniforms.resolution.value}set resolution(i){this.uniforms.resolution.value.copy(i)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(i){this.defines&&(i===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),i===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var JA=new X.Vector4,Mi=new X.Vector3,wi=new X.Vector3,b=new X.Vector4,S=new X.Vector4,LA=new X.Vector4,fA=new X.Vector3,kA=new X.Matrix4,n=new X.Line3,oi=new X.Vector3,TA=new X.Box3,PA=new X.Sphere,FA=new X.Vector4,gA,mA;function Ki(K,i,A){return FA.set(0,0,-i,1).applyMatrix4(K.projectionMatrix),FA.multiplyScalar(1/FA.w),FA.x=mA/A.width,FA.y=mA/A.height,FA.applyMatrix4(K.projectionMatrixInverse),FA.multiplyScalar(1/FA.w),Math.abs(Math.max(FA.x,FA.y))}function Xi(K,i){let A=K.matrixWorld,E=K.geometry,l=E.attributes.instanceStart,c=E.attributes.instanceEnd,w=Math.min(E.instanceCount,l.count);for(let M=0,x=w;M<x;M++){n.start.fromBufferAttribute(l,M),n.end.fromBufferAttribute(c,M),n.applyMatrix4(A);let o=new X.Vector3,U=new X.Vector3;gA.distanceSqToSegment(n.start,n.end,U,o),U.distanceTo(o)<mA*.5&&i.push({point:U,pointOnLine:o,distance:gA.origin.distanceTo(U),object:K,face:null,faceIndex:M,uv:null,uv1:null})}}function ri(K,i,A){let E=i.projectionMatrix,c=K.material.resolution,w=K.matrixWorld,M=K.geometry,x=M.attributes.instanceStart,o=M.attributes.instanceEnd,U=Math.min(M.instanceCount,x.count),B=-i.near;gA.at(1,LA),LA.w=1,LA.applyMatrix4(i.matrixWorldInverse),LA.applyMatrix4(E),LA.multiplyScalar(1/LA.w),LA.x*=c.x/2,LA.y*=c.y/2,LA.z=0,fA.copy(LA),kA.multiplyMatrices(i.matrixWorldInverse,w);for(let L=0,D=U;L<D;L++){if(b.fromBufferAttribute(x,L),S.fromBufferAttribute(o,L),b.w=1,S.w=1,b.applyMatrix4(kA),S.applyMatrix4(kA),b.z>B&&S.z>B)continue;if(b.z>B){let Q=b.z-S.z,V=(b.z-B)/Q;b.lerp(S,V)}else if(S.z>B){let Q=S.z-b.z,V=(S.z-B)/Q;S.lerp(b,V)}b.applyMatrix4(E),S.applyMatrix4(E),b.multiplyScalar(1/b.w),S.multiplyScalar(1/S.w),b.x*=c.x/2,b.y*=c.y/2,S.x*=c.x/2,S.y*=c.y/2,n.start.copy(b),n.start.z=0,n.end.copy(S),n.end.z=0;let q=n.closestPointToPointParameter(fA,!0);n.at(q,oi);let g=X.MathUtils.lerp(b.z,S.z,q),m=g>=-1&&g<=1,u=fA.distanceTo(oi)<mA*.5;if(m&&u){n.start.fromBufferAttribute(x,L),n.end.fromBufferAttribute(o,L),n.start.applyMatrix4(w),n.end.applyMatrix4(w);let Q=new X.Vector3,V=new X.Vector3;gA.distanceSqToSegment(n.start,n.end,V,Q),A.push({point:V,pointOnLine:Q,distance:gA.origin.distanceTo(V),object:K,face:null,faceIndex:L,uv:null,uv1:null})}}}var zA=class extends X.Mesh{constructor(i=new iA,A=new DA({color:Math.random()*16777215})){super(i,A),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let i=this.geometry,A=i.attributes.instanceStart,E=i.attributes.instanceEnd,l=new Float32Array(2*A.count);for(let w=0,M=0,x=A.count;w<x;w++,M+=2)Mi.fromBufferAttribute(A,w),wi.fromBufferAttribute(E,w),l[M]=M===0?0:l[M-1],l[M+1]=l[M]+Mi.distanceTo(wi);let c=new X.InstancedInterleavedBuffer(l,2,1);return i.setAttribute("instanceDistanceStart",new X.InterleavedBufferAttribute(c,1,0)),i.setAttribute("instanceDistanceEnd",new X.InterleavedBufferAttribute(c,1,1)),this}raycast(i,A){let E=this.material.worldUnits,l=i.camera;if(l===null&&!E&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),E===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let c=i.params.Line2!==void 0&&i.params.Line2.threshold||0;gA=i.ray;let w=this.matrixWorld,M=this.geometry,x=this.material;mA=x.linewidth+c,M.boundingSphere===null&&M.computeBoundingSphere(),PA.copy(M.boundingSphere).applyMatrix4(w);let o;if(E)o=mA*.5;else{let B=Math.max(l.near,PA.distanceToPoint(gA.origin));o=Ki(l,B,x.resolution)}if(PA.radius+=o,gA.intersectsSphere(PA)===!1)return;M.boundingBox===null&&M.computeBoundingBox(),TA.copy(M.boundingBox).applyMatrix4(w);let U;if(E)U=mA*.5;else{let B=Math.max(l.near,TA.distanceToPoint(gA.origin));U=Ki(l,B,x.resolution)}TA.expandByScalar(U),gA.intersectsBox(TA)!==!1&&(E?Xi(this,A):ri(this,l,A))}onBeforeRender(i){let A=this.material.uniforms;A&&A.resolution&&(i.getViewport(JA),this.material.uniforms.resolution.value.set(JA.z,JA.w))}};var I=IA(YA());var C={ink:1315860,ghost:9407364,green:3126555,red:14755372,pink:15634082,purple:9063632,paper:15987180},ai={ink:{c:C.ink,w:1.6},bold:{c:C.ink,w:2.6},thin:{c:C.ink,w:1,o:.55},dash:{c:C.ink,w:1.2,d:!0,o:.75},ghost:{c:C.ghost,w:1,d:!0,o:.75,ds:.25,gs:.18},faint:{c:C.ghost,w:.8,o:.5},contour:{c:C.ink,w:.8,o:.35},contourMajor:{c:C.ink,w:1.1,o:.6},green:{c:C.green,w:2.8},greenThin:{c:C.green,w:1.4},greenDash:{c:C.green,w:2,d:!0,ds:.3,gs:.2},red:{c:C.red,w:2.4},redDash:{c:C.red,w:2,d:!0,ds:.25,gs:.18},pink:{c:C.pink,w:1.6,d:!0,ds:.4,gs:.3},purple:{c:C.purple,w:3}},hA=new Set;function Ui(K,i){for(let A of hA)A.resolution.set(K,i)}var Wi={stand:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.12,.47],[.135,.76],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]],walk:[[-.2,0],[-.13,0],[0,.42],[.11,0],[.18,0],[.08,.5],[.15,.5],[.12,.62],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.15,.6],[-.08,.53]],sit:[[-.09,.22],[.12,.22],[.12,0],[.19,0],[.19,.3],[.07,.33],[.09,.52],[.08,.6],[.03,.62],[-.03,.62],[-.08,.6],[-.1,.4]],talk:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.1,.55],[.26,.68],[.24,.73],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]]},_A={};function yi(K){if(_A[K])return _A[K];let i=new I.Shape(Wi[K].map(([E,l])=>new I.Vector2(E,l))),A=new I.Shape;return A.absarc(0,K==="sit"?.7:.93,.075,0,Math.PI*2,!1),_A[K]=new I.ShapeGeometry([i,A],10)}var xi=11,XA=()=>((xi=xi*16807%2147483647)-1)/2147483646,J=(K,i)=>K+(i-K)*XA(),bA=class{constructor(i){this.id=i,this.group=new I.Group,this.mats=[],this.labels=[],this.figures=[],this.ticks=[],this.view={pos:new I.Vector3(16,10,18),target:new I.Vector3(0,2,0)},this.k=0}setView(i,A){return this.view={pos:new I.Vector3(...i),target:new I.Vector3(...A)},this}mat(i){let A=typeof i=="string"?ai[i]:i,E=new DA({color:A.c,linewidth:A.w,transparent:!0,opacity:A.o??1,dashed:!!A.d,dashSize:A.ds??.18,gapSize:A.gs??.13,worldUnits:!1,depthWrite:!1});return E.userData.base=A.o??1,this.mats.push(E),hA.add(E),E}segs(i,A="ink",E=this.group){if(!i.length)return null;let l=new iA;l.setPositions(i);let c=new zA(l,this.mat(A));return c.computeLineDistances(),E.add(c),c}poly(i,A="ink",E=!1,l=this.group){let c=[];for(let w=0;w<i.length-1;w++)c.push(...i[w],...i[w+1]);return E&&c.push(...i[i.length-1],...i[0]),this.segs(c,A,l)}box(i,A,E,l=[0,0,0],c="ink",w=0,M={}){let x=new I.Group;x.position.set(...l),x.rotation.y=w,this.group.add(x);let o=i/2,U=E/2,B=[[-o,0,-U],[o,0,-U],[o,0,U],[-o,0,U]],L=[];for(let D=0;D<4;D++){let F=B[D],q=B[(D+1)%4];M.noBottom||L.push(F[0],0,F[2],q[0],0,q[2]),L.push(F[0],A,F[2],q[0],A,q[2]),L.push(F[0],0,F[2],F[0],A,F[2])}if(this.segs(L,c,x),M.fill&&this.fillBox(i,A,E,[0,0,0],M.fill,M.fillOpacity??.08,x),M.floors){let D=[];for(let F=M.floors;F<A-.01;F+=M.floors)for(let q=0;q<4;q++){let g=B[q],m=B[(q+1)%4];D.push(g[0],F,g[2],m[0],F,m[2])}this.segs(D,M.floorStyle||"thin",x)}return x}fillBox(i,A,E,l,c,w=.08,M=this.group){let x=new I.MeshBasicMaterial({color:c,transparent:!0,opacity:w,depthWrite:!1,side:I.DoubleSide});x.userData.base=w,this.mats.push(x);let o=new I.Mesh(new I.BoxGeometry(i,A,E),x);return o.position.set(l[0],l[1]+A/2,l[2]),M.add(o),o}fill(i,A,E=.1,l="xz",c=0,w=this.group,M=!1){let x=new I.Shape(i.map(([L,D])=>new I.Vector2(L,D))),o=new I.ShapeGeometry(x),U=new I.MeshBasicMaterial({color:A,transparent:!M,opacity:E,depthWrite:M,side:I.DoubleSide});U.userData.base=E,this.mats.push(U);let B=new I.Mesh(o,U);return l==="xz"?(B.rotation.x=Math.PI/2,B.position.y=c):l==="yz"?(B.rotation.y=-Math.PI/2,B.position.x=c):B.position.z=c,w.add(B),B}circle(i,A=[0,0,0],E="ink",l="xz",c=72,w=0,M=Math.PI*2){let x=[];for(let o=0;o<=c;o++){let U=w+(M-w)*(o/c),B=Math.cos(U)*i,L=Math.sin(U)*i;x.push(l==="xz"?[A[0]+B,A[1],A[2]+L]:l==="xy"?[A[0]+B,A[1]+L,A[2]]:[A[0],A[1]+L,A[2]+B])}return this.poly(x,E)}grid(i,A,E,l="faint",c=0,w=0,M=0){let x=[];for(let o=-i/2;o<=i/2+1e-6;o+=E)x.push(w+o,c,M-A/2,w+o,c,M+A/2);for(let o=-A/2;o<=A/2+1e-6;o+=E)x.push(w-i/2,c,M+o,w+i/2,c,M+o);return this.segs(x,l)}dots(i,A,E,l=0){let c=[];for(let w=-i/2;w<=i/2;w+=E)for(let M=-A/2;M<=A/2;M+=E)c.push(w-.04,l,M,w+.04,l,M);return this.segs(c,{c:C.ink,w:1.4,o:.25})}stairs(i,A,E,l,c,w,M,x="green",o=-1){let U=[],B=A,L=E;for(let D=0;D<c;D++)U.push(i-l/2,B,L,i+l/2,B,L),U.push(i-l/2,B,L,i-l/2,B+w,L,i+l/2,B,L,i+l/2,B+w,L),B+=w,U.push(i-l/2,B,L,i+l/2,B,L),U.push(i-l/2,B,L,i-l/2,B,L+o*M,i+l/2,B,L,i+l/2,B,L+o*M),L+=o*M;return this.segs(U,x)}shelf(i,A,E,l=0,c="thin",w=4,M=null){let x=new I.Group;x.position.set(...E),x.rotation.y=l,this.group.add(x);let o=[],U=[],B=A/w;for(let L=0;L<=w;L++)o.push(-i/2,L*B,0,i/2,L*B,0);o.push(-i/2,0,0,-i/2,A,0,i/2,0,0,i/2,A,0);for(let L=0;L<w;L++){let D=-i/2+.05;for(;D<i/2-.05;){let F=B*J(.55,.85);XA()>.1&&U.push(D,L*B,0,D,L*B+F,0),D+=J(.06,.16)}}return this.segs(o,c,x),this.segs(U,M||{c:C.ink,w:.8,o:.35},x),x}contours(i,A,E,l,c,w,M,x="contour",o=0,U=0){let B=[],L=[],D=(E-A)/w,F=(c-l)/w,q=[];for(let g=0;g<=w;g++){q.push([]);for(let m=0;m<=w;m++)q[g].push(i(A+m*D,l+g*F))}M.forEach((g,m)=>{let u=o&&m%o===0?L:B;for(let Q=0;Q<w;Q++)for(let V=0;V<w;V++){let Y=[[V,Q],[V+1,Q],[V+1,Q+1],[V,Q+1]],s=Y.map(([G,e])=>q[e][G]),h=[];for(let G=0;G<4;G++){let e=s[G],t=s[(G+1)%4];if(e<g!=t<g){let O=(g-e)/(t-e),[v,p]=Y[G],[N,$]=Y[(G+1)%4];h.push([A+(v+(N-v)*O)*D,g+U,l+(p+($-p)*O)*F])}}h.length>=2&&u.push(...h[0],...h[1]),h.length===4&&u.push(...h[2],...h[3])}}),this.segs(B,x),L.length&&this.segs(L,"contourMajor")}person(i,A,E="green",l={}){let c=E==="green"?C.green:E==="red"?C.red:E==="ink"?C.ink:C.ghost,w=new I.MeshBasicMaterial({color:c,transparent:!0,opacity:1,side:I.DoubleSide,depthWrite:!0});w.userData.base=E==="ghost"?.6:1,this.mats.push(w);let M=new I.Group;M.position.set(...A),this.group.add(M);let x=new I.Mesh(yi(i),w),o=(l.h||1.75)/.98;if(x.scale.setScalar(o*J(.94,1.06)),M.add(x),l.ring===!0&&E!=="ghost"){let U=[],B=l.ringR||.45;for(let L=0;L<40;L++){let D=L/40*Math.PI*2,F=(L+1)/40*Math.PI*2;U.push(Math.cos(D)*B,.01,Math.sin(D)*B,Math.cos(F)*B,.01,Math.sin(F)*B)}this.segs(U,E==="red"?"redDash":E==="green"?"greenThin":"thin",M)}return this.figures.push({g:M,mesh:x,fixed:l.yaw}),M}label(i,A,E=""){return this.labels.push({text:i,pos:new I.Vector3(...A),cls:E}),this}tick(i){return this.ticks.push(i),this}setK(i){this.k=i;for(let A of this.mats)A.opacity=A.userData.base*i;this.group.visible=i>.002}};var nA=IA(YA());var ji=(K,i,A)=>{let E=Math.min(1,Math.max(0,(A-K)/(i-K)));return E*E*(3-2*E)},QA=(K,i,A)=>K+(i-K)*A,SA=(K,i)=>{let A=Math.sin(K*127.1+i*311.7)*43758.5453;return A-Math.floor(A)},Vi=(K,i)=>{let A=Math.floor(K),E=Math.floor(i),l=K-A,c=i-E,w=l*l*(3-2*l),M=c*c*(3-2*c),x=SA(A,E),o=SA(A+1,E),U=SA(A,E+1),B=SA(A+1,E+1);return x+(o-x)*w+(U-x)*M+(x-o-U+B)*w*M},EA={half:20,up:8,upZ0:-18,upZ1:-13,lowZ0:12.5,lowZ1:17.5},z={x0:1.7,x1:7.9,z0:-5.4,z1:4.3,floor:3.6,tier:2.2};function Z(K,i){let{up:A,upZ1:E,lowZ0:l}=EA;if(i<=E)return A;if(i>=l)return 0;let c=(i-E)/(l-E),w=A*(1-(.55*c+.45*ji(.15,.95,c)));return w+=(Vi(K*.19+3,i*.19)-.5)*2.4*Math.sin(Math.PI*c),w}function OA(K){let{up:i,upZ1:A,lowZ0:E}=EA;return K<=A?i:K<z.z0?QA(i,z.floor,(K-A)/(z.z0-A)):K<=z.z1?z.floor:K<E?QA(z.floor,0,(K-z.z1)/(E-z.z1)):0}var Li=(K=.5)=>{let i=[];for(let A=.25;A<EA.up;A+=K)i.push(A);return i};function rA(K,i={}){let{half:A,up:E,upZ0:l,upZ1:c,lowZ0:w,lowZ1:M}=EA;(o=>{let U=[];for(let L of[-A,A]){for(let D=0;D<60;D++){let F=-A+D/60*2*A,q=-A+(D+1)/60*2*A;U.push(L,Z(L,F),F,L,Z(L,q),q)}U.push(L,-1.2,-A,L,-1.2,A,L,-1.2,-A,L,E,-A,L,-1.2,A,L,0,A)}U.push(-A,-1.2,-A,A,-1.2,-A,-A,E,-A,A,E,-A,-A,-1.2,A,A,-1.2,A,-A,0,A,A,0,A),K.segs(U,o)})(i.edge||"thin"),K.contours(Z,-A,A,c,w,90,Li(.5),"contour",4);for(let[o,U,B]of[[l,c,E],[w,M,0]])K.segs([-A,B,o,A,B,o,-A,B,U,A,B,U],"thin"),K.segs([-A,B,(o+U)/2,A,B,(o+U)/2],"ghost");if(K.label("Javakhishvili st.",[-14,E+.6,(l+c)/2],"small"),K.label("Sakanela st. \xB7 embankment",[-12,.6,(w+M)/2],"small"),K.label("\u2192 Mtkvari",[14,.4,A+1.5],"small"),i.context!==!1){let o=[[13.4,6.8,3.6,3,7,.25],[-13.2,6.2,3.1,3.4,5,-.3],[15.5,-6.6,3.4,3.2,13,.12],[-17,-2.8,2.6,2.8,7,.5],[7.4,9.8,2.3,2,5,-.6]];for(let[V,Y,s,h,G,e]of o){let t=Z(V,Y)-.3,O=i.ruins==="bold"?"ink":"ghost";K.box(s,G*.65,h,[V,t,Y],O,e,{noBottom:!0,floors:2.4,floorStyle:i.ruins==="bold"?"thin":"faint"}),K.box(s,G*.35,h,[V,t+G*.65,Y],i.ruins==="bold"?"dash":"faint",e,{noBottom:!0})}let U=-9.7,B=-9.6,L=Z(U,B)-.2,D=i.museum==="bold"?"bold":"thin";K.box(3.7,2.4,2.7,[U,L,B],D,.05);let F=(V,Y,s)=>[U+V,L+Y,B+s];K.poly([F(-1.85,2.4,-1.35),F(0,3.6,0),F(1.85,2.4,1.35)],D),K.poly([F(1.85,2.4,-1.35),F(0,3.6,0),F(-1.85,2.4,1.35)],D);for(let[V,Y,s]of[[16,3.7,21],[11,2.6,15],[-5,4.5,6],[-10.5,2.8,4]])K.box(Y,s,2.2,[V,E+.3,-19],"faint");let q=17.4,g=2.3,m=Z(q,g),u=18,Q=[];for(let V=0;V<u;V+=1.1)Q.push(q-.3,m+V,g,q+.3,m+V+1.1,g,q+.3,m+V,g,q-.3,m+V+1.1,g);Q.push(q-.3,m,g,q-.3,m+u,g,q+.3,m,g,q+.3,m+u,g),Q.push(q+3,m+u,g,q-15,m+u,g,q,m+u+2,g,q-15,m+u,g,q,m+u+2,g,q+3,m+u,g),Q.push(q-10,m+u,g,q-10,m+u-6,g),K.segs(Q,"faint")}}function Ni(K,i={}){let{up:A,upZ1:E,lowZ0:l}=EA,c=z.floor,w=c+z.tier,M=w+z.tier;for(let U of i.sides||[-1,1]){let B=U*z.x0,L=U*z.x1,D=(B+L)/2,F=z.x1-z.x0,q=z.z1-z.z0,g=(z.z0+z.z1)/2;K.box(F,M-c,q,[D,c,g],"ink",0,{floors:z.tier,floorStyle:"ink",fill:C.ink,fillOpacity:i.fillOpacity??.035});let m=[];for(let u=z.z0+1;u<z.z1;u+=1)m.push(B,c,u,B,M,u);if(K.segs(m,"thin"),i.shelves!==!1)for(let u of[c,w])for(let Q=z.z0+1.3;Q<z.z1-.8;Q+=1.6)K.shelf(F*.55,1.5,[L-U*(.5+F*.275),u,Q],0,"greenThin",4,{c:C.green,w:.8,o:.5})}K.box(z.x0*2,z.tier,3,[0,w,-.5],"ink",0,{fill:C.green,fillOpacity:.06});let x=[],o=(U,B,L,D)=>{let F=Math.max(1,Math.round((B-U)/.45)),q=(B-U)/F,g=(L-D)/F;for(let m=0;m<F;m++){let u=U+q*m,Q=L-g*m;x.push(-1.3,Q,u,1.3,Q,u,-1.3,Q,u,-1.3,Q-g,u,1.3,Q,u,1.3,Q-g,u,-1.3,Q-g,u,1.3,Q-g,u),x.push(-1.3,Q-g,u,-1.3,Q-g,u+q,1.3,Q-g,u,1.3,Q-g,u+q)}};o(E,z.z0,A,z.floor),o(z.z1,l,z.floor,0),K.segs(x,"green"),K.fill([[-1.3,z.z0],[1.3,z.z0],[1.3,z.z1],[-1.3,z.z1]],C.green,.16,"xz",z.floor+.01),K.poly([[-1.3,z.floor,z.z0],[-1.3,z.floor,z.z1]],"green"),K.poly([[1.3,z.floor,z.z0],[1.3,z.floor,z.z1]],"green"),K.box(z.x1-z.x0-1.5,.01,z.z0-E,[(z.x0+z.x1)/2,A,(E+z.z0)/2],"greenThin")}function Bi(K,i=6){let A=[];for(let E=0;E<i;E++){let l=K.person(E%3?"walk":"stand",[J(-.8,.8),0,0],"green",{ringR:.5});A.push({g:l,ph:E/i,sp:J(.012,.02),dir:E%2?1:-1})}K.tick(E=>{for(let l of A){let c=(l.ph+E*l.sp)%1;l.dir<0&&(c=1-c);let w=QA(EA.upZ1-1,EA.lowZ0+1,c);l.g.position.set(l.g.position.x,OA(w),w)}})}function Fi(){let K={},i=A=>K[A]=new bA(A);{let A=i("cover"),E=6,l=8.5,c=x=>{let o=[[0,0,-l/2],[x*E,.6,-l/2],[x*E,.6,l/2],[0,0,l/2]];A.poly(o,"ink",!0);let U=[];for(let B=0;B<16;B++){let L=-l/2+1+B*.42,D=J(.5,1)*(E-1.2);x<0&&U.push(-.6,.06,L,-.6-D,.06+.6*(D/E),L)}A.segs(U,"faint")};c(-1),c(1),A.segs([0,0,-l/2,0,0,l/2],"bold");let w=(x,o)=>3.2*Math.exp(-((x-3.2)**2+(o+.3)**2)/5)+.6;A.contours(w,.4,5.8,-3.8,3.8,50,[.9,1.3,1.7,2.1,2.5,2.9,3.3],"contour");let M=[];for(let x=0;x<=40;x++){let o=x/40,U=QA(1,5.2,o),B=Math.sin(o*5)*1.2;M.push([U,w(U,B)+.05,B])}A.poly(M,"green"),A.person("walk",[3,w(3,.2),.2],"green",{h:.9,ringR:.3}),A.person("stand",[-3.4,.4,1.5],"green",{h:.9,ringR:.3}),A.person("stand",[-1.8,.2,-2.4],"red",{h:.9,ringR:.3}),A.label("BUNDLE SPACE",[-3,.5,-l/2-.8],"title"),A.setView([7,9,11],[.4,.6,0])}{let A=i("name"),E=22,l=13;A.box(.6,l,E,[-4,0,-E/2+4],"ink",0,{fill:C.ink,fillOpacity:.022});let c=[];for(let w=4;w<l-1;w+=2.2)for(let M=-16;M<2;M+=3.2)c.push([M,w]);for(let[w,M]of c.filter(()=>XA()<.45))A.poly([[-3.65,M,w],[-3.65,M,w+1.8],[-3.65,M+1.2,w+1.8],[-3.65,M+1.2,w]],"greenThin",!0);A.box(.6,l+4,E,[4,0,-E/2+4],"pink",0,{fill:C.pink,fillOpacity:.12}),A.fill([[-3.7,-14],[0,-14],[0,4],[-3.7,4]],C.green,.12,"xz",.01),A.poly([[0,0,-14],[0,0,4]],"dash"),A.segs([-3.7,0,4,3.7,0,4],"thin"),A.person("stand",[-2,0,1.5],"green"),A.person("walk",[2.2,0,-1],"red"),A.label("public in nature",[-2,2.6,1.5],"green"),A.label("public in name",[2.2,2.6,-1],"red"),A.setView([1,3.2,17],[0,5,-6])}{let A=i("enclosed");A.dots(36,14,1.5),A.box(7,9,7,[-13,0,0],"ink",0,{floors:3,fill:C.ink,fillOpacity:.022}),A.poly([[-11.6,0,3.52],[-11.6,2.4,3.52],[-10.4,2.4,3.52],[-10.4,0,3.52]],"red"),A.person("stand",[-11,0,6],"red"),A.box(9,6,8,[0,4.2,0],"ink",0,{floors:3,fill:C.ink,fillOpacity:.022});for(let[E,l]of[[-4,-3.5],[4,-3.5],[-4,3.5],[4,3.5]])A.segs([E,0,l,E,4.2,l],"ink");A.fill([[-6,-5],[6,-5],[6,5],[-6,5]],C.green,.14,"xz",.01),A.poly([[-17,.02,0],[17,.02,0]],"greenDash"),A.person("walk",[-2,0,1],"green"),A.person("sit",[1.5,0,-1.5],"green"),A.person("stand",[3,0,2],"green"),A.person("walk",[.5,0,3.5],"green"),A.poly([[9,0,-5],[17,0,-5],[17,0,5],[9,0,5]],"dash",!0),A.person("stand",[12,0,1],"green"),A.person("walk",[14.5,0,-2],"green"),A.label("building",[-13,10.2,0]),A.label("intermediate model",[0,11.4,0],"green"),A.label("public space",[13,.6,5.5]),A.setView([6,14,34],[0,3.5,0])}{let A=i("agents");A.box(16,11,.6,[0,0,-3],"ink",0,{fill:C.ink,fillOpacity:.022}),A.circle(3.2,[3,6.5,-2.65],"ink","xy"),A.circle(3.2,[3,6.5,-2.65],{c:C.pink,w:4,o:.5},"xy",72,-.6,1.2),A.fill(Array.from({length:48},(E,l)=>[3+Math.cos(l/48*6.283)*3.2,6.5+Math.sin(l/48*6.283)*3.2]),C.pink,.16,"xy",-2.66),A.poly([[2.3,3.3,-2.64],[2.3,5.6,-2.64],[3.5,5.6,-2.64],[3.5,3.3,-2.64]],"ink",!0);for(let E=0;E<4;E++)A.box(16,.45,1.1,[0,E*.45,1.6-E*1.1],E===3?"green":"greenThin",0,{noBottom:E>0});A.person("sit",[-5,.45,2.05],"green"),A.person("sit",[-3.8,.9,.95],"green"),A.person("sit",[-1.5,1.35,-.15],"green"),A.person("sit",[4.2,.9,.95],"green"),A.person("stand",[6.2,0,3.6],"green"),A.person("walk",[-6.5,0,4],"green"),A.label("sit on its edge",[-3.8,3.8,1]),A.label("a pathway",[-6.5,2.6,4.5]),A.label("a play inside",[3,10.4,-2.6],"red"),A.setView([-6,6,22],[0,4,0])}{let A=i("requisites");A.dots(20,26,1.5),A.box(8,8,8,[0,2.2,-6],"ink",0,{fill:C.ink,fillOpacity:.022}),A.segs([-2,0,-2,-2,2.2,-2,2,0,-2,2,2.2,-2],"ink"),A.fill([[-2,4.2],[2,4.2],[2,8.2],[-2,8.2]],C.pink,.35,"xy",-1.98),A.poly([[-2,4.2,-1.98],[2,4.2,-1.98],[2,8.2,-1.98],[-2,8.2,-1.98]],"red",!0),[["knowledge",7.5],["interest",4.5],["belonging",1.5]].forEach(([l,c],w)=>{let M=4.2-w*.6,x=3.6-w*.3;A.poly([[-M/2,0,c],[-M/2,x,c],[M/2,x,c],[M/2,0,c]],w===2?"redDash":"dash"),A.label(l,[M/2+.4,x,c],w===2?"red small":"small")}),A.person("stand",[0,0,10],"red"),A.person("walk",[-.4,0,3],"ink",{ring:!1}),A.person("stand",[-6,0,9],"ghost"),A.person("walk",[6.5,0,7],"ghost"),A.label("logical",[-5.5,4.6,6.5],"small"),A.label("sensual",[-5.5,3.6,1.5],"small"),A.setView([13,7,19],[0,3,0])}{let A=i("inclusion");for(let E of[-1,1])A.box(6,12,10,[E*7.5,0,0],"ink",0,{floors:4,floorStyle:"ink",fill:C.green,fillOpacity:.07}),A.shelf(4.2,2,[E*7.5,4,-4.9],0,"greenThin",3,{c:C.green,w:.8,o:.5});A.box(9,.5,10,[0,4,0],"ink"),A.fill([[-4.5,-5],[4.5,-5],[4.5,5],[-4.5,5]],C.green,.12,"xz",4.51);for(let E of[-2.2,2.2])for(let l of[-3.5,0,3.5])A.segs([E,0,l,E,4,l],"thin");A.segs([-4.5,0,-12,-4.5,0,12,4.5,0,-12,4.5,0,12],"thin"),A.segs([0,0,-12,0,0,12],"ghost"),A.fill([[-4.5,-12],[4.5,-12],[4.5,12],[-4.5,12]],C.ink,.05,"xz",0),[[-1,4.5,1,"stand"],[1.5,4.5,-2,"walk"],[3,4.5,2,"stand"],[-1.5,0,4,"walk"],[1.2,0,7,"walk"],[-7,0,3,"stand"],[-8.5,4,2,"sit"],[7.5,8,2,"stand"],[8,0,2.5,"walk"],[6.5,4,3,"sit"],[-7.5,12,1,"walk"],[7,12,-1,"stand"]].forEach(([E,l,c,w])=>A.person(w,[E,l,c],"green")),A.label("no line between building and street",[0,13.6,0],"green"),A.setView([3,9,30],[0,5,0])}{let A=i("threshold");A.box(8,9,8,[0,0,-2],"bold",.5,{fill:C.ink,fillOpacity:.04}),A.box(8,9,8,[0,-9,-2],{c:C.ink,w:1,o:.18,d:!0},.5);let E=[];for(let[M,x]of[[-4,-4],[4,-4],[4,4],[-4,4]]){let o=Math.cos(.5),U=Math.sin(.5),B=M*o+x*U,L=-M*U+x*o-2;E.push(B,9,L,B,34,L)}A.segs(E,"pink"),A.fillBox(8,25,8,[0,9,-2],C.pink,.1).rotation.y=.5;let l=[],c=Math.cos(.5),w=Math.sin(.5);for(let[M,x]of[[-5.5,-5.5],[5.5,-5.5],[5.5,5.5],[-5.5,5.5],[-5.5,-5.5]])l.push([M*c+x*w,.02,-M*w+x*c-2]);A.poly(l,"redDash"),A.person("stand",[.8,0,6.5],"red",{yaw:Math.PI}),A.label("museum",[1,9.8,2],"big"),A.label("visual consumption only",[-6,1.2,6],"red small"),A.setView([-3,2.2,21],[0,6.5,-2])}{let A=i("cities");A.grid(30,14,1,"faint"),A.box(18,.45,.7,[0,0,-3],"ink"),A.box(18,5,.3,[0,0,-4.2],"thin",0,{fill:C.ink,fillOpacity:.022});for(let l=0;l<11;l++)A.person("sit",[-8+l*1.6,.45,-3.1],"green",{ring:!1});[["walk","walk"],["stand","stand"],["sit","sit"],["stand","watch"],["stand","listen"],["talk","talk"]].forEach(([l,c],w)=>{let M=-11+w*4.4;A.person(l,[M,0,2.5],"green"),l==="sit"&&A.box(1,.45,.6,[M,0,2.5],"thin"),c==="talk"&&A.person("stand",[M+.9,0,2.5],"green",{ring:!1}),c==="watch"&&A.poly([[M,1.6,2.5],[M+3,1.2,8]],"greenDash"),A.label(c,[M,-.1,4.2],"small")}),A.label("5 km/h",[12,.6,7],"big"),A.poly([[-14,.02,6.5],[10,.02,6.5]],"dash"),A.segs([10,.02,6.5,9.3,.02,6.1,10,.02,6.5,9.3,.02,6.9],"ink"),A.setView([4,7,21],[0,1.6,0])}{let A=i("access");A.dots(26,20,1.5),A.box(10,4,6,[0,0,-4],"ink",0,{fill:C.ink,fillOpacity:.022}),A.box(11,4.5,9,[-.5,4,-2.5],"ink",0,{fill:C.ink,fillOpacity:.022}),A.box(4.5,4,5.5,[2.2,8.5,-4],"thin");for(let E of[-5.8,4.8])A.segs([E,0,1.9,E,4,1.9],"ink");A.fill([[-5.8,-1],[4.8,-1],[4.8,2],[-5.8,2]],C.green,.22,"xz",.01),A.poly([[-5.8,.02,-1],[4.8,.02,-1],[4.8,.02,2],[-5.8,.02,2]],"greenDash",!0),A.box(9,.45,.6,[-.5,0,-.6],"greenThin"),[-4,-3,-2.2,-1,.3,1.2].forEach(E=>A.person("sit",[E,.45,-.7],"green",{ring:!1})),A.person("stand",[2.8,0,1],"green"),A.person("stand",[3.5,0,1.2],"green"),A.person("walk",[-8,0,6],"ghost"),A.person("walk",[7,0,7],"ghost"),A.label("public",[-9,.4,7]),A.label("in-between",[-.5,.4,2.8],"green"),A.label("public",[9,.4,7]),A.setView([9,6,20],[0,3.5,0])}{let A=i("tube"),E=34,l=6,c=2.4,w=2.1,M=[],x=[];for(let F=-E/2;F<=E/2+.01;F+=1.7){let q=Math.abs(Math.abs(F)-E/2)<.9?x:M;for(let g=0;g<48;g++){let m=g/48*Math.PI*2,u=(g+1)/48*Math.PI*2;q.push(F,l+c+Math.sin(m)*c,Math.cos(m)*w,F,l+c+Math.sin(u)*c,Math.cos(u)*w)}}A.segs(M,{c:C.ink,w:1,o:.4}),A.segs(x,"ink");let o=[];for(let F of[.35,1.2,1.95,2.8,Math.PI+.35,Math.PI+2.8])o.push(-E/2,l+c+Math.sin(F)*c,Math.cos(F)*w,E/2,l+c+Math.sin(F)*c,Math.cos(F)*w);A.segs(o,"thin"),A.segs([-E/2,l,-1.6,E/2,l,-1.6,-E/2,l,1.6,E/2,l,1.6],"ink"),A.fill([[-E/2,-1.6],[E/2,-1.6],[E/2,1.6],[-E/2,1.6]],C.green,.12,"xz",l+.01);for(let F=-E/2+1.5;F<E/2-1;F+=1.6)for(let q of[-1.2,1.2])XA()<.8&&A.box(1.1,J(.9,1.6),.7,[F,l,q],{c:C.ink,w:.9,o:.6});let U=[];for(let F=0;F<6;F++){let q=-9+F*3.6;U.push(q-.5,0,-14,q-.5,0,14,q+.5,0,-14,q+.5,0,14)}A.segs(U,"thin");let B=[];for(let F=-14;F<=14;F+=.9)B.push(-10.5,0,F,10.5,0,F);A.segs(B,"faint");let L=[];for(let F of[-1,1]){let g=l/14,m=.5;for(let u=0;u<14;u++){let Q=F*(E/2+u*m),V=l-u*g;L.push(Q,V,-1.2,Q,V,1.2,Q,V,-1.2,Q,V-g,-1.2,Q,V,1.2,Q,V-g,1.2,Q,V-g,-1.2,Q+F*m,V-g,-1.2,Q,V-g,1.2,Q+F*m,V-g,1.2,Q,V-g,-1.2,Q,V-g,1.2)}}A.segs(L,"ink");let D=[];for(let F=0;F<9;F++)D.push({g:A.person(F%2?"walk":"stand",[0,l,J(-.5,.5)],"green",{ringR:.4}),ph:XA(),sp:J(.01,.02)*(F%2?1:-1)});A.tick(F=>{for(let q of D)q.g.position.x=-E/2+1+((q.ph+F*q.sp)%1+1)%1*(E-2)}),A.label("station square",[-E/2-6,.6,3],"small"),A.label("nadzaladevi",[E/2+6,.6,3],"small"),A.label("177 m",[0,l+c*2+1.6,0],"big"),A.segs([-E/2,l+c*2+.8,0,E/2,l+c*2+.8,0,-E/2,l+c*2+.4,0,-E/2,l+c*2+1.2,0,E/2,l+c*2+.4,0,E/2,l+c*2+1.2,0],"dash"),A.setView([10,14,34],[0,4.5,0])}{let A=i("bellinzona"),E=(o,U)=>Math.max(0,9*Math.exp(-((U+16)**2)/50)+3*Vi(o*.15,U*.15)+.25*(o-6)*(o>6?1:0));A.contours(E,-6,30,-30,10,80,[.8,1.6,2.4,3.2,4,4.8,5.6,6.4,7.2,8,8.8,9.6],"contour",3);for(let[o,U,B,L,D]of[[-14,-6,4,5,9],[-19,-1,4,4,13],[-13,4,4,4,7],[-20,7,4,5,10],[-18,-10,4,4,6]])A.box(B,D,L,[o,0,U],"faint");let l=3.2,c=-11,w=24;A.box(w-c,.3,2.4,[(c+w)/2,l,0],"ink"),A.fill([[c,-1.2],[w,-1.2],[w,1.2],[c,1.2]],C.green,.16,"xz",l+.31);let M=[];for(let o=c;o<=w;o+=2.5)M.push(o,l+.3,-1.2,o,l+3,-1.2,o,l+3,-1.2,o,l+3,1.2,o,l+.3,1.2,o,l+3,1.2,o,0,0,o,l,0);M.push(c,l+3,-1.2,w,l+3,-1.2,c,l+3,1.2,w,l+3,1.2),A.segs(M,"greenThin");let x=[];for(let o=0;o<5;o++)x.push({g:A.person("walk",[0,l+.3,J(-.5,.5)],"green",{ringR:.4}),ph:o/5,sp:.012*(o%2?1:-1)});A.tick(o=>{for(let U of x)U.g.position.x=c+1+((U.ph+o*U.sp)%1+1)%1*(w-c-2)}),A.label("city",[-17,14,0]),A.label("Ticino valley",[24,1,6]),A.label("the walkway",[6,7.6,0],"green"),A.setView([4,18,34],[3,2,-3])}{let A=i("bundle");for(let l of[-1,1])for(let c=-26;c<6;c+=4)A.shelf(4,9,[l*2.2,0,c],l*Math.PI/2,"thin",9,{c:C.ink,w:.7,o:.22});A.fill([[-1.5,-28],[1.5,-28],[1.5,6],[-1.5,6]],C.green,.2,"xz",.01),A.poly([[-1.5,.02,-28],[-1.5,.02,6]],"green"),A.poly([[1.5,.02,-28],[1.5,.02,6]],"green");for(let[l,c,w]of[[-8,3,16],[-5,2.5,22],[6,3,18],[9,3,12],[-11,3,11],[12,3,20]])A.box(c,w,3,[l,0,-40],"faint");A.circle(7,[-3.2,.03,0],"dash"),A.circle(7,[3.2,.03,0],"dash"),A.label("public building",[-7,.4,7.5],"small"),A.label("infrastructure",[7,.4,7.5],"small"),A.label("bundle space",[0,.4,4.5],"green");let E=A.person("walk",[0,0,-4],"green");A.tick(l=>{E.position.z=4-l*.9%30}),A.person("stand",[.4,0,-14],"green"),A.setView([-7,5,15],[0,4.5,-9]),A.fit=.42}{let A=i("site");rA(A),A.label("the void in the centre",[0,6,0],"small"),A.setView([30,26,40],[0,2,0]),A.fit=.66}{let A=i("swing");rA(A,{ruins:"bold"}),A.label("demolished since 1952 \xB7 stopped 2008",[14,12,6],"red small"),A.person("stand",[9,Z(9,4),4],"ghost"),A.person("walk",[-6,Z(-6,2),2],"ghost"),A.setView([36,14,26],[2,3,0]),A.fit=.66}{let A=i("remembrance");rA(A,{museum:"bold"}),A.label("Mikheil Javakhishvili house-museum \xB7 1900\u20131937",[-9.7,Z(-9.7,-9.6)+5,-9.6]),A.person("stand",[-7.4,Z(-7.4,-8),-8],"green"),A.setView([-20,13,10],[-9,5,-9]),A.fit=.5}{let A=i("newpath");rA(A);let E=[[0,EA.up+.15,-15.5],[0,OA(-13)+.15,-13]];for(let l=-12;l<=12.5;l+=.5)E.push([0,OA(l)+.15,l]);E.push([0,.15,15],[9,.15,15]),A.poly(E,"green"),A.poly(E.map(([l,c,w])=>[l,c+.02,w]),{c:C.green,w:8,o:.18}),Bi(A,5),A.label("new convenient axis",[1.5,9.5,-10],"green"),A.setView([24,20,30],[0,3,0]),A.fit=.66}{let A=i("masterplan");rA(A,{context:!0});let E=[[-8.5,-13],[8.5,-13],[8.5,12.5],[-8.5,12.5]].map(([w,M])=>[w,Z(w,M)+.1,M]),l=[];for(let w=0;w<4;w++){let[M,,x]=E[w],[o,,U]=E[(w+1)%4];for(let B=0;B<20;B++){let L=B/20,D=(B+1)/20,F=QA(M,o,L),q=QA(x,U,L),g=QA(M,o,D),m=QA(x,U,D);l.push(F,Z(F,q)+.1,q,g,Z(g,m)+.1,m)}}A.segs(l,"redDash"),A.label("the plot \xB7 2500 m\xB2",[8.5,7,-13],"red");let c=[];for(let w=-15.5;w<=15;w+=.5)c.push([0,Math.max(OA(w),Z(0,w))+.15,w]);A.poly(c,"green"),A.setView([.01,62,6],[0,0,0])}{let A=i("curtains"),E=34,l=[],c=[],w=[];for(let M=-E/2;M<=E/2;M+=1.6)l.push(M,0,0,M,2.6,0,M,0,2.2,M,2.8,2.2),c.push(M,2.6,-.2,M,2.85,2.4);c.push(-E/2,2.6,-.2,E/2,2.6,-.2,-E/2,2.85,2.4,E/2,2.85,2.4,-E/2,2.72,1.1,E/2,2.72,1.1),A.segs(l,"ink"),A.segs(c,"thin");for(let M=-E/2;M<E/2;M+=J(.9,1.5)){let x=J(.6,1.1),o=J(.8,1.4),U=J(.6,1.1);w.push(M,U,2.2,M+x,U,2.2,M+x,U,2.2,M+x,U+o,2.2,M+x,U+o,2.2,M,U+o,2.2,M,U+o,2.2,M,U,2.2)}A.segs(w,{c:C.ink,w:.8,o:.4}),A.fill([[-E/2,0],[E/2,0],[E/2,2.2],[-E/2,2.2]],C.ink,.05,"xz",.01),A.segs([-E/2,0,-3.5,E/2,0,-3.5,-E/2,0,-1,E/2,0,-1],"ghost"),A.person("walk",[3,0,1.1],"green"),A.person("walk",[-6,0,1.2],"ghost"),A.fill([[8.5,0],[E/2,0],[E/2,2.2],[8.5,2.2]],C.green,.2,"xz",.02),A.label("\u201Ctemporary\u201D cover",[-10,3.6,1]),A.label("rekindled",[13,.5,3.4],"green"),A.setView([-19,2.1,-1.5],[6,1.4,1.3]),A.fit=.2}{let A=i("hill");rA(A);let E=M=>{let x=new nA.CatmullRomCurve3(M.map(([U,B])=>new nA.Vector3(U,0,B))),o=x.getPoints(120).map(U=>[U.x,Z(U.x,U.z)+.12,U.z]);return A.poly(o,"purple"),x},l=E([[10.3,12.2],[9.4,9.1],[11.7,4.6],[9.7,.6],[11.1,-4.6],[9.4,-9.7],[10.3,-12.9]]),c=E([[-5.7,12.2],[-7.4,8.6],[-9.4,4.9],[-7.4,.6],[-8.9,-4],[-6.9,-7.4],[-4.6,-12.9]]);E([[11.1,-4.6],[14.3,-1.7],[18.3,-2.6]]);let w=[[l,.1],[l,.55],[c,.3],[c,.8]].map(([M,x],o)=>({g:A.person(o%2?"walk":"stand",[0,0,0],"green",{ringR:.5}),c:M,ph:x}));A.tick(M=>{for(let x of w){let o=x.c.getPoint((x.ph+M*.012)%1);x.g.position.set(o.x,Z(o.x,o.z),o.z)}}),A.label("footstep-carved paths",[11,7,-4],"small"),A.setView([32,16,30],[2,3,0]),A.fit=.66}{let A=i("program");[["served","green",[["lobby",5,4],["book library",7,5],["reading",5,4],["media room",3.5,3],["kids area",3.5,3],["terrace",5,3]]],["servant","ink",[["reception",3,2.5],["wardrobe",2.5,2.5],["offices",4,3],["archive",4,3],["storage",3,2.5]]],["service","ghost",[["HVAC",3,3],["generator",3,3]]]].forEach(([l,c,w],M)=>{let x=(2-M)*4.6,o=-12;w.forEach(([U,B,L],D)=>{let F=D%2*1.5-.75;A.box(B,2,L,[o+B/2,x,F],c==="green"?"green":c,0,c==="green"?{fill:C.green,fillOpacity:.1}:{}),A.label(U,[o+B/2,x+2.6,F],c==="green"?"green small":"small"),o+=B+.8}),A.label(l,[-15.5,x+1,0],"big"),A.segs([-13,x,0,-14.5,x,0],"thin")}),A.person("stand",[-8.5,9.2,.5],"green"),A.person("sit",[3,9.2,-.3],"green"),A.person("walk",[10,9.2,.5],"green"),A.setView([4,14,30],[0,5,0]),A.fit=1.1}{let A=i("section"),E=[];for(let l=-20;l<=20;l+=.5)E.push([l,Math.min(Z(0,l),l>EA.upZ1&&l<EA.lowZ0?OA(l):99)]);A.fill([...E,[20,-3],[-20,-3]],C.ink,.92,"yz",.01,A.group,!0),A.poly(E.map(([l,c])=>[0,c,l]),"bold"),A.contours(Z,1.4,20,-20,20,70,Li(1),"contour"),Ni(A,{shelves:!0,fillOpacity:.02,sides:[1]}),Bi(A,6);for(let[l,c,w,M]of[[4.5,z.floor+z.tier,-2,"sit"],[5.5,z.floor,2,"stand"],[4,z.floor,-1,"sit"],[-.3,z.floor+z.tier,-.5,"stand"],[5,z.floor+2*z.tier,0,"sit"]])A.person(M,[l,c,w],"green");A.label("Javakhishvili st.",[0,EA.up+1.2,-17],"small"),A.label("embankment",[0,1,16],"small"),A.label("library over and under the path",[0,z.floor+z.tier*2+1.6,-.5],"green"),A.setView([-34,9,4],[0,4,0])}return K}var dA={5:(window.THESIS_PAGES||[])[4],7:(window.THESIS_PAGES||[])[6],9:(window.THESIS_PAGES||[])[8],11:(window.THESIS_PAGES||[])[10],13:(window.THESIS_PAGES||[])[12],15:(window.THESIS_PAGES||[])[14],17:(window.THESIS_PAGES||[])[16],19:(window.THESIS_PAGES||[])[18],21:(window.THESIS_PAGES||[])[20],23:(window.THESIS_PAGES||[])[22],25:(window.THESIS_PAGES||[])[24],27:(window.THESIS_PAGES||[])[26],29:(window.THESIS_PAGES||[])[28],31:(window.THESIS_PAGES||[])[30],33:(window.THESIS_PAGES||[])[32],35:(window.THESIS_PAGES||[])[34],37:(window.THESIS_PAGES||[])[36],39:(window.THESIS_PAGES||[])[38],41:(window.THESIS_PAGES||[])[40],43:(window.THESIS_PAGES||[])[42],45:(window.THESIS_PAGES||[])[44],47:(window.THESIS_PAGES||[])[46],49:(window.THESIS_PAGES||[])[48]};var lA=[{pdf:1,scene:"cover",title:"Bundle Space"},{pdf:3,scene:"cover",title:"Table of content"},{pdf:4,scene:"name",title:"Name vs Nature",page:1},{pdf:6,scene:"enclosed",title:"Public buildings as enclosed public spaces",page:3},{pdf:8,scene:"agents",title:"Agents of experience",page:5},{pdf:10,scene:"requisites",title:"Senseless requisites",page:7},{pdf:12,scene:"inclusion",title:"Inclusion through indifference",page:9},{pdf:14,scene:"threshold",title:"Thresdoesn\u2019thold",page:11},{pdf:16,scene:"cities",title:"Cities for who?",page:13},{pdf:18,scene:"cities",title:"Cities for who?",page:15},{pdf:20,scene:"access",title:"Accessibility vs relevancy",page:17},{pdf:22,scene:"access",title:"Accessibility vs relevancy",page:19},{pdf:24,scene:"tube",title:"\u201CPerekhadnoi\u201D",page:21},{pdf:26,scene:"bellinzona",title:"Bellinzona bathhouse",page:23},{pdf:28,scene:"bundle",title:"Bundle space",page:25},{pdf:30,scene:"bundle",title:"Bundle space",page:27},{pdf:32,scene:"site",title:"Project \xB7 Sakanela street library",page:29},{pdf:34,scene:"swing",title:"Swing, swept",page:31},{pdf:36,scene:"remembrance",title:"In remembrance",page:33},{pdf:38,scene:"newpath",title:"New path unlocked",page:35},{pdf:40,scene:"masterplan",title:"Masterplan \xB7 1:1000",page:37},{pdf:42,scene:"curtains",title:"Pulling the curtains",page:39},{pdf:44,scene:"hill",title:"Hill climb",page:41},{pdf:46,scene:"program",title:"Program breakdown",page:43},{pdf:48,scene:"section",title:"Section 1-1 \xB7 1:500",page:45},{pdf:50,scene:"cover",title:"Bibliography",page:47}];for(let K of lA)dA[K.pdf+1]&&(K.img=K.pdf+1);var cA=10,uA=K=>Math.min(1,Math.max(0,K)),eA=K=>K<.5?4*K*K*K:1-Math.pow(-2*K+2,3)/2,Oi=K=>1+(1.7+1)*Math.pow(K-1,3)+1.7*Math.pow(K-1,2),_={frame:[0,.9],image:[.55,1.6],lines:[.9,3.6],fills:[2.8,3.9],people:[3.1,4.2],rays:[3.5,4.7],out:.6},aA=(K,[i,A])=>uA((K-i)/(A-i));function gi(K={}){let i=K.fov??30,A=K.aspect??1.6,E=new R.Group;E.name="ThesisSpreads";let l=Fi(),c=new R.Box3,w=new R.Sphere,M={};for(let[V,Y]of Object.entries(l)){let s=new R.Group;s.add(Y.group),Y.group.updateMatrixWorld(!0),c.makeEmpty(),Y.group.traverse(y=>{if(y.geometry){y.geometry.computeBoundingBox();let wA=y.geometry.boundingBox.clone().applyMatrix4(y.matrixWorld);isFinite(wA.min.x)&&c.union(wA)}}),c.getBoundingSphere(w);let h=cA/w.radius;s.scale.setScalar(h),s.position.set(-w.center.x*h,-c.min.y*h+.02,-w.center.z*h),s.updateMatrix(),s.visible=!1,E.add(s);let G=s.matrix,e=Y.view.target.clone().applyMatrix4(G),t=Y.view.pos.clone().applyMatrix4(G),O=w.center.clone().applyMatrix4(G),v=c.clone().applyMatrix4(G),p=t.clone().sub(e),N=p.length();p.normalize();let $=R.MathUtils.degToRad(i)/2,MA=Math.atan(Math.tan($)*A),k=e.clone().lerp(O,.35),WA=(cA+O.distanceTo(k)*.5)*(Y.fit??.82)/Math.sin(Math.min($,MA)),yA={pos:k.clone().addScaledVector(p,Math.max(N*.6,WA)),target:k,center:O,box:v},RA=[],qA=[];Y.group.traverse(y=>{if(y.isLineSegments2){let wA=y.geometry.attributes.instanceStart.count;y.userData.n=wA,RA.push(y)}else y.isMesh&&!Y.figures.some(wA=>wA.mesh===y)&&qA.push(y)});for(let y of Y.figures)y.s0=y.mesh.scale.x;M[V]={id:V,sk:Y,holder:s,view:yA,lines:RA,fills:qA,scale:h,state:"off",t0:0,k:0}}let x={},o=new R.TextureLoader,U=(()=>{let V=new R.Group;E.add(V);let Y=new R.MeshBasicMaterial({transparent:!0,opacity:0,side:R.DoubleSide,depthWrite:!1}),s=new R.Mesh(new R.PlaneGeometry(.706,1),Y);V.add(s);let h=(a,oA,f)=>{let W=new DA({color:a,linewidth:oA,transparent:!0,opacity:0,dashed:f,dashSize:.5,gapSize:.35,depthWrite:!1});return hA.add(W),W},G=h(1315860,1.4,!1),e=h(1315860,.8,!1),t=h(3126555,1.3,!0),O=h(1315860,.8,!0),v=.353,p=.5,N=[],$=[],MA=[[-v,p],[v,p],[v,-p],[-v,-p]],k=(a,oA)=>Math.sin(a*1.7+oA)*.004+Math.sin(a*.31+oA*2)*.006;for(let a=0;a<2;a++){let oA=a?$:N,f=a?.012:0;for(let W=0;W<4;W++){let[AA,KA]=MA[W],[CA,xA]=MA[(W+1)%4],UA=24,BA=a?.03:.015;for(let T=0;T<UA;T++){let VA=T/UA*(1+2*BA)-BA,d=(T+1)/UA*(1+2*BA)-BA;oA.push(AA+(CA-AA)*VA+k(T,W+a)+f,KA+(xA-KA)*VA+k(T+3,W)-f,.002,AA+(CA-AA)*d+k(T+1,W+a)+f,KA+(xA-KA)*d+k(T+4,W)-f,.002)}}}let HA=new iA;HA.setPositions(N);let WA=new iA;WA.setPositions($);let yA=new zA(HA,G),RA=new zA(WA,e);V.add(yA,RA);let qA=new zA(new iA,t),y=new zA(new iA,O);qA.frustumCulled=y.frustumCulled=yA.frustumCulled=RA.frustumCulled=!1,E.add(qA,y);let wA=new R.MeshBasicMaterial({color:3126555,transparent:!0,opacity:0,side:R.DoubleSide,depthWrite:!1}),jA=new R.Mesh(new R.BufferGeometry,wA);jA.frustumCulled=!1,E.add(jA);let r={img:null,t0:-1e9,out:-1,k:0,size:1,center:new R.Vector3,targets:[],extra:[]},GA=[0,0,0,0].map(()=>new R.Vector3),qi=new R.Vector3,$A=new R.Quaternion,Ai=new R.Quaternion;function Ci(a,oA,f){if(r.img=a.img||null,r.t0=f,r.out=-1,!r.img)return;x[r.img]||(x[r.img]=o.load(dA[r.img]),x[r.img].colorSpace=R.SRGBColorSpace),Y.map=x[r.img],Y.needsUpdate=!0;let W=oA.view,AA=new R.Vector3(0,1,0),KA=W.pos.clone().sub(W.target).normalize(),CA=new R.Vector3().crossVectors(AA,KA).normalize(),xA=new R.Vector3().crossVectors(CA,AA).normalize();r.size=cA*.46,r.center.copy(W.target).addScaledVector(CA,-cA*.42).addScaledVector(AA,cA*.3).addScaledVector(KA,cA*.32),r.center.y=Math.max(r.center.y,r.size*.62);let UA=W.center.clone();UA.y=Math.min(UA.y,W.box.min.y+(W.box.max.y-W.box.min.y)*.35),r.targets=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([VA,d])=>UA.clone().addScaledVector(CA,VA*cA*.5).addScaledVector(xA,d*cA*.35)),r.extra=[];let BA=a.pdf*977,T=()=>(BA=BA*16807%2147483647)/2147483647;for(let VA=0;VA<10;VA++){let d=W.box;r.extra.push([T()-.5,T()-.5,new R.Vector3(R.MathUtils.lerp(d.min.x,d.max.x,T()),R.MathUtils.lerp(d.min.y,d.min.y+(d.max.y-d.min.y)*.5,T()),R.MathUtils.lerp(d.min.z,d.max.z,T())),T()*.5])}}function zi(a){r.out<0&&(r.out=a)}function Di(a,oA){let f=a-r.t0,W=r.out<0?1:1-uA((a-r.out)/_.out),AA=r.img&&W>0;if(V.visible=qA.visible=y.visible=jA.visible=!!AA,!AA)return;V.position.copy(r.center),V.position.y+=Math.sin(a*.8)*r.size*.03,E.getWorldQuaternion(Ai),oA.getWorldQuaternion($A),V.quaternion.copy(Ai.invert().multiply($A)),V.rotateY(Math.sin(a*.4)*.08),V.scale.setScalar(r.size),V.updateMatrix();let KA=aA(f,_.frame),CA=eA(aA(f,_.image)),xA=eA(aA(f,_.rays));yA.geometry.instanceCount=Math.ceil(KA*96),RA.geometry.instanceCount=Math.ceil(uA(KA*1.4-.25)*96),G.opacity=W,e.opacity=.45*W*(1-CA*.6),Y.opacity=CA*W,[[-v,p],[v,p],[v,-p],[-v,-p]].forEach(([H,sA],NA)=>GA[NA].set(H,sA,0).applyMatrix4(V.matrix));let UA=[];for(let H=0;H<4;H++)UA.push(...GA[H].toArray(),...qi.lerpVectors(GA[H],r.targets[H],xA).toArray());qA.geometry.setPositions(UA),qA.computeLineDistances();let BA=[];for(let[H,sA,NA,ZA]of r.extra){let vA=eA(uA((f-_.rays[0]-ZA)/(_.rays[1]-_.rays[0]))),ii=new R.Vector3(H*.706,sA,0).applyMatrix4(V.matrix);BA.push(...ii.toArray(),...ii.clone().lerp(NA,vA).toArray())}y.geometry.setPositions(BA),y.computeLineDistances();let T=r.targets,VA=[],d=H=>GA[H].clone().lerp(T[H],xA);for(let H=0;H<4;H++){let sA=GA[H],NA=GA[(H+1)%4],ZA=d((H+1)%4),vA=d(H);VA.push(...sA.toArray(),...NA.toArray(),...ZA.toArray(),...sA.toArray(),...ZA.toArray(),...vA.toArray())}jA.geometry.setAttribute("position",new R.Float32BufferAttribute(VA,3)),t.opacity=.75*xA*W,O.opacity=.35*xA*W,wA.opacity=.035*xA*W,t.dashOffset=-a*.8,O.dashOffset=-a*.5}function Qi(){[G,e,t,O].forEach(a=>{hA.delete(a),a.dispose()}),Y.dispose(),wA.dispose(),[HA,WA,qA.geometry,y.geometry,jA.geometry,s.geometry].forEach(a=>a.dispose())}return{set:Ci,hide:zi,update:Di,dispose:Qi}})();function B(V,Y){let s=V.sk;if(V.state==="off")return;let h=1;if(V.state==="out"&&(h=1-uA((Y-V.t1)/_.out),h<=0)){V.state="off",V.holder.visible=!1;return}let G=Y-V.t0,e=V.lines.length,t=aA(G,_.lines);V.lines.forEach((N,$)=>{let MA=$/Math.max(1,e)*.62,k=eA(uA((t-MA)/.38));N.geometry.instanceCount=k>=1?1/0:Math.ceil(k*N.userData.n),N.visible=k>0,N.material.opacity=N.material.userData.base*h});let O=eA(aA(G,_.fills));for(let N of V.fills)N.material.opacity=N.material.userData.base*O*h;let v=aA(G,_.people),p=s.figures.length;s.figures.forEach((N,$)=>{let MA=uA((v-$/Math.max(1,p)*.5)/.5);N.mesh.scale.setScalar(N.s0*Math.max(1e-4,Oi(MA))),N.mesh.material.opacity=N.mesh.material.userData.base*Math.min(1,MA*3)*h,N.mesh.visible=MA>0})}let L=-1,D=0,F=new R.Vector3,q=new R.Vector3;function g(V){V=Math.max(0,Math.min(lA.length-1,V|0));let Y=lA[V],s=M[Y.scene],h=L>=0&&lA[L].scene===Y.scene;for(let G of Object.values(M))G!==s&&G.state==="in"&&(G.state="out",G.t1=D);!h||s.state!=="in"?(s.state="in",s.t0=D,s.holder.visible=!0,B(s,D),U.set(Y,s,D)):U.set(Y,s,D-_.lines[0]),L=V}function m(V,Y,s){D=V,s&&Ui(s.width,s.height),E.updateMatrixWorld(),Y&&Y.getWorldPosition(F);for(let h of Object.values(M))if(h.state!=="off"){B(h,V);for(let G of h.sk.ticks)G(V);if(Y)for(let G of h.sk.figures){if(G.fixed!==void 0){G.mesh.rotation.y=G.fixed;continue}G.g.getWorldPosition(q);let e=Math.atan2(F.x-q.x,F.z-q.z),t=0;for(let O=G.g.parent;O;O=O.parent)t+=O.rotation.y;G.mesh.rotation.y=e-t}}Y&&U.update(V,Y)}function u(V){let Y=M[lA[Math.max(0,Math.min(lA.length-1,V|0))].scene].view;return{pos:Y.pos.clone(),target:Y.target.clone()}}function Q(){U.dispose();for(let V of Object.values(M))for(let Y of V.sk.mats)hA.delete(Y),Y.dispose();E.traverse(V=>{V.geometry&&V.geometry.dispose()});for(let V of Object.values(x))V.dispose();E.removeFromParent()}return{group:E,count:lA.length,extent:{radius:cA,width:2*cA,height:2*cA},spreads:lA.map(V=>({pdf:V.pdf,img:V.img||null,title:V.title,page:V.page??null})),leftPage:V=>lA[Math.max(0,Math.min(lA.length-1,V|0))].pdf,view:u,setSpread:g,current:()=>L,update:m,dispose:Q}}return hi(ei);})();

return __TS.createSpreadDeck;
}
window.ThesisSpreads = { createSpreadDeck: function(THREE, opts){
  if (!THREE) throw new Error('ThesisSpreads: pass THREE');
  if (!impl) { impl = load(THREE); bound = THREE; }
  else if (bound !== THREE) throw new Error('ThesisSpreads: already bound to a different THREE');
  return impl(opts || {});
} };
})();
