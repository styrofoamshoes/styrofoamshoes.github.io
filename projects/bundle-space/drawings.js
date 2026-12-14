/* ThesisSpreads: Bundle Space booklet drawings for the landing deck. window.ThesisSpreads.createSpreadDeck(THREE, opts) */
(function(){
var impl = null, bound = null;
function load(__HOST_THREE__){
var __TS=(()=>{var Vt=Object.create;var Fe=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var Pt=Object.getOwnPropertyNames;var Lt=Object.getPrototypeOf,Ut=Object.prototype.hasOwnProperty;var Ot=(c,n)=>()=>{try{return n||c((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},jt=(c,n)=>{for(var e in n)Fe(c,e,{get:n[e],enumerable:!0})},rt=(c,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of Pt(n))!Ut.call(c,s)&&s!==e&&Fe(c,s,{get:()=>n[s],enumerable:!(t=Bt(n,s))||t.enumerable});return c};var ke=(c,n,e)=>(e=c!=null?Vt(Lt(c)):{},rt(n||!c||!c.__esModule?Fe(e,"default",{value:c,enumerable:!0}):e,c)),It=c=>rt(Fe({},"__esModule",{value:!0}),c);var Ee=Ot((tn,at)=>{at.exports=__HOST_THREE__});var $t={};jt($t,{createSpreadDeck:()=>Tt});var M=ke(Ee());var H=ke(Ee(),1);var I=ke(Ee(),1),lt=new I.Box3,Ne=new I.Vector3,oe=class extends I.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let n=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],t=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(t),this.setAttribute("position",new I.Float32BufferAttribute(n,3)),this.setAttribute("uv",new I.Float32BufferAttribute(e,2))}applyMatrix4(n){let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(n),t.applyMatrix4(n),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(n){let e;n instanceof Float32Array?e=n:Array.isArray(n)&&(e=new Float32Array(n));let t=new I.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceStart",new I.InterleavedBufferAttribute(t,3,0)),this.setAttribute("instanceEnd",new I.InterleavedBufferAttribute(t,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(n){let e;n instanceof Float32Array?e=n:Array.isArray(n)&&(e=new Float32Array(n));let t=new I.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceColorStart",new I.InterleavedBufferAttribute(t,3,0)),this.setAttribute("instanceColorEnd",new I.InterleavedBufferAttribute(t,3,3)),this}fromWireframeGeometry(n){return this.setPositions(n.attributes.position.array),this}fromEdgesGeometry(n){return this.setPositions(n.attributes.position.array),this}fromMesh(n){return this.fromWireframeGeometry(new I.WireframeGeometry(n.geometry)),this}fromLineSegments(n){let e=n.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new I.Box3);let n=this.attributes.instanceStart,e=this.attributes.instanceEnd;n!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(n),lt.setFromBufferAttribute(e),this.boundingBox.union(lt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new I.Sphere),this.boundingBox===null&&this.computeBoundingBox();let n=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(n!==void 0&&e!==void 0){let t=this.boundingSphere.center;this.boundingBox.getCenter(t);let s=0;for(let r=0,i=n.count;r<i;r++)Ne.fromBufferAttribute(n,r),s=Math.max(s,t.distanceToSquared(Ne)),Ne.fromBufferAttribute(e,r),s=Math.max(s,t.distanceToSquared(Ne));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var N=ke(Ee(),1);N.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new N.Vector2},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};N.ShaderLib.line={uniforms:N.UniformsUtils.merge([N.UniformsLib.common,N.UniformsLib.fog,N.UniformsLib.line]),vertexShader:`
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
		`};var ze=class extends N.ShaderMaterial{constructor(n){super({type:"LineMaterial",uniforms:N.UniformsUtils.clone(N.ShaderLib.line.uniforms),vertexShader:N.ShaderLib.line.vertexShader,fragmentShader:N.ShaderLib.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(n)}get color(){return this.uniforms.diffuse.value}set color(n){this.uniforms.diffuse.value=n}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(n){n===!0!==this.worldUnits&&(this.needsUpdate=!0),n===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(n){this.uniforms.linewidth&&(this.uniforms.linewidth.value=n)}get dashed(){return"USE_DASH"in this.defines}set dashed(n){n===!0!==this.dashed&&(this.needsUpdate=!0),n===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(n){this.uniforms.dashScale.value=n}get dashSize(){return this.uniforms.dashSize.value}set dashSize(n){this.uniforms.dashSize.value=n}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(n){this.uniforms.dashOffset.value=n}get gapSize(){return this.uniforms.gapSize.value}set gapSize(n){this.uniforms.gapSize.value=n}get opacity(){return this.uniforms.opacity.value}set opacity(n){this.uniforms&&(this.uniforms.opacity.value=n)}get resolution(){return this.uniforms.resolution.value}set resolution(n){this.uniforms.resolution.value.copy(n)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(n){this.defines&&(n===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),n===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Ke=new H.Vector4,ct=new H.Vector3,ft=new H.Vector3,Z=new H.Vector4,q=new H.Vector4,ge=new H.Vector4,$e=new H.Vector3,et=new H.Matrix4,X=new H.Line3,pt=new H.Vector3,Ze=new H.Box3,qe=new H.Sphere,me=new H.Vector4,ye,De;function dt(c,n,e){return me.set(0,0,-n,1).applyMatrix4(c.projectionMatrix),me.multiplyScalar(1/me.w),me.x=De/e.width,me.y=De/e.height,me.applyMatrix4(c.projectionMatrixInverse),me.multiplyScalar(1/me.w),Math.abs(Math.max(me.x,me.y))}function Ct(c,n){let e=c.matrixWorld,t=c.geometry,s=t.attributes.instanceStart,r=t.attributes.instanceEnd,i=Math.min(t.instanceCount,s.count);for(let o=0,l=i;o<l;o++){X.start.fromBufferAttribute(s,o),X.end.fromBufferAttribute(r,o),X.applyMatrix4(e);let a=new H.Vector3,f=new H.Vector3;ye.distanceSqToSegment(X.start,X.end,f,a),f.distanceTo(a)<De*.5&&n.push({point:f,pointOnLine:a,distance:ye.origin.distanceTo(f),object:c,face:null,faceIndex:o,uv:null,uv1:null})}}function Wt(c,n,e){let t=n.projectionMatrix,r=c.material.resolution,i=c.matrixWorld,o=c.geometry,l=o.attributes.instanceStart,a=o.attributes.instanceEnd,f=Math.min(o.instanceCount,l.count),p=-n.near;ye.at(1,ge),ge.w=1,ge.applyMatrix4(n.matrixWorldInverse),ge.applyMatrix4(t),ge.multiplyScalar(1/ge.w),ge.x*=r.x/2,ge.y*=r.y/2,ge.z=0,$e.copy(ge),et.multiplyMatrices(n.matrixWorldInverse,i);for(let u=0,w=f;u<w;u++){if(Z.fromBufferAttribute(l,u),q.fromBufferAttribute(a,u),Z.w=1,q.w=1,Z.applyMatrix4(et),q.applyMatrix4(et),Z.z>p&&q.z>p)continue;if(Z.z>p){let b=Z.z-q.z,d=(Z.z-p)/b;Z.lerp(q,d)}else if(q.z>p){let b=q.z-Z.z,d=(q.z-p)/b;q.lerp(Z,d)}Z.applyMatrix4(t),q.applyMatrix4(t),Z.multiplyScalar(1/Z.w),q.multiplyScalar(1/q.w),Z.x*=r.x/2,Z.y*=r.y/2,q.x*=r.x/2,q.y*=r.y/2,X.start.copy(Z),X.start.z=0,X.end.copy(q),X.end.z=0;let m=X.closestPointToPointParameter($e,!0);X.at(m,pt);let g=H.MathUtils.lerp(Z.z,q.z,m),E=g>=-1&&g<=1,S=$e.distanceTo(pt)<De*.5;if(E&&S){X.start.fromBufferAttribute(l,u),X.end.fromBufferAttribute(a,u),X.start.applyMatrix4(i),X.end.applyMatrix4(i);let b=new H.Vector3,d=new H.Vector3;ye.distanceSqToSegment(X.start,X.end,d,b),e.push({point:d,pointOnLine:b,distance:ye.origin.distanceTo(d),object:c,face:null,faceIndex:u,uv:null,uv1:null})}}}var ve=class extends H.Mesh{constructor(n=new oe,e=new ze({color:Math.random()*16777215})){super(n,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let n=this.geometry,e=n.attributes.instanceStart,t=n.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let i=0,o=0,l=e.count;i<l;i++,o+=2)ct.fromBufferAttribute(e,i),ft.fromBufferAttribute(t,i),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+ct.distanceTo(ft);let r=new H.InstancedInterleavedBuffer(s,2,1);return n.setAttribute("instanceDistanceStart",new H.InterleavedBufferAttribute(r,1,0)),n.setAttribute("instanceDistanceEnd",new H.InterleavedBufferAttribute(r,1,1)),this}raycast(n,e){let t=this.material.worldUnits,s=n.camera;if(s===null&&!t&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),t===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=n.params.Line2!==void 0&&n.params.Line2.threshold||0;ye=n.ray;let i=this.matrixWorld,o=this.geometry,l=this.material;De=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),qe.copy(o.boundingSphere).applyMatrix4(i);let a;if(t)a=De*.5;else{let p=Math.max(s.near,qe.distanceToPoint(ye.origin));a=dt(s,p,l.resolution)}if(qe.radius+=a,ye.intersectsSphere(qe)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ze.copy(o.boundingBox).applyMatrix4(i);let f;if(t)f=De*.5;else{let p=Math.max(s.near,Ze.distanceToPoint(ye.origin));f=dt(s,p,l.resolution)}Ze.expandByScalar(f),ye.intersectsBox(Ze)!==!1&&(t?Ct(this,e):Wt(this,s,e))}onBeforeRender(n){let e=this.material.uniforms;e&&e.resolution&&(n.getViewport(Ke),this.material.uniforms.resolution.value.set(Ke.z,Ke.w))}};var R=ke(Ee());var y={ink:1315860,ghost:9407364,green:3126555,yellow:11850764,red:14755372,pink:15634082,purple:9063632,paper:15987180},Gt={ink:{c:y.ink,w:1.6},bold:{c:y.ink,w:2.6},thin:{c:y.ink,w:1,o:.55},dash:{c:y.ink,w:1.2,d:!0,o:.75},ghost:{c:y.ghost,w:1,d:!0,o:.75,ds:.25,gs:.18},faint:{c:y.ghost,w:.8,o:.5},contour:{c:y.ink,w:.8,o:.35},contourMajor:{c:y.ink,w:1.1,o:.6},green:{c:y.green,w:2.8},greenThin:{c:y.green,w:1.4},greenDash:{c:y.green,w:2,d:!0,ds:.3,gs:.2},yellowDash:{c:y.yellow,w:2,d:!0,ds:.3,gs:.2},red:{c:y.red,w:2.4},redDash:{c:y.red,w:2,d:!0,ds:.25,gs:.18},pink:{c:y.pink,w:1.6,d:!0,ds:.4,gs:.3},purple:{c:y.purple,w:3}},Be=new Set;function ht(c,n){for(let e of Be)e.resolution.set(c,n)}var Ft={stand:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.12,.47],[.135,.76],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]],walk:[[-.2,0],[-.13,0],[0,.42],[.11,0],[.18,0],[.08,.5],[.15,.5],[.12,.62],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.15,.6],[-.08,.53]],sit:[[-.09,.22],[.12,.22],[.12,0],[.19,0],[.19,.3],[.07,.33],[.09,.52],[.08,.6],[.03,.62],[-.03,.62],[-.08,.6],[-.1,.4]],talk:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.1,.55],[.26,.68],[.24,.73],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]]},tt={};function Nt(c){if(tt[c])return tt[c];let n=new R.Shape(Ft[c].map(([t,s])=>new R.Vector2(t,s))),e=new R.Shape;return e.absarc(0,c==="sit"?.7:.93,.075,0,Math.PI*2,!1),tt[c]=new R.ShapeGeometry([n,e],10)}var ut=11,Pe=()=>((ut=ut*16807%2147483647)-1)/2147483646,Q=(c,n)=>c+(n-c)*Pe(),Xe=class{constructor(n){this.id=n,this.group=new R.Group,this.mats=[],this.labels=[],this.figures=[],this.ticks=[],this.view={pos:new R.Vector3(16,10,18),target:new R.Vector3(0,2,0)},this.k=0}setView(n,e){return this.view={pos:new R.Vector3(...n),target:new R.Vector3(...e)},this}mat(n){let e=typeof n=="string"?Gt[n]:n,t=new ze({color:e.c,linewidth:e.w,transparent:!0,opacity:e.o??1,dashed:!!e.d,dashSize:e.ds??.18,gapSize:e.gs??.13,worldUnits:!1,depthWrite:!1});return t.userData.base=e.o??1,this.mats.push(t),Be.add(t),t}segs(n,e="ink",t=this.group){if(!n.length)return null;let s=new oe;s.setPositions(n);let r=new ve(s,this.mat(e));return r.computeLineDistances(),t.add(r),r}poly(n,e="ink",t=!1,s=this.group){let r=[];for(let i=0;i<n.length-1;i++)r.push(...n[i],...n[i+1]);return t&&r.push(...n[n.length-1],...n[0]),this.segs(r,e,s)}box(n,e,t,s=[0,0,0],r="ink",i=0,o={}){let l=new R.Group;l.position.set(...s),l.rotation.y=i,this.group.add(l);let a=n/2,f=t/2,p=[[-a,0,-f],[a,0,-f],[a,0,f],[-a,0,f]],u=[];for(let w=0;w<4;w++){let h=p[w],m=p[(w+1)%4];o.noBottom||u.push(h[0],0,h[2],m[0],0,m[2]),u.push(h[0],e,h[2],m[0],e,m[2]),u.push(h[0],0,h[2],h[0],e,h[2])}if(this.segs(u,r,l),o.fill&&this.fillBox(n,e,t,[0,0,0],o.fill,o.fillOpacity??.08,l),o.floors){let w=[];for(let h=o.floors;h<e-.01;h+=o.floors)for(let m=0;m<4;m++){let g=p[m],E=p[(m+1)%4];w.push(g[0],h,g[2],E[0],h,E[2])}this.segs(w,o.floorStyle||"thin",l)}return l}fillBox(n,e,t,s,r,i=.08,o=this.group){let l=new R.MeshBasicMaterial({color:r,transparent:!0,opacity:i,depthWrite:!1,side:R.DoubleSide});l.userData.base=i,this.mats.push(l);let a=new R.Mesh(new R.BoxGeometry(n,e,t),l);return a.position.set(s[0],s[1]+e/2,s[2]),o.add(a),a}fill(n,e,t=.1,s="xz",r=0,i=this.group,o=!1){let l=new R.Shape(n.map(([u,w])=>new R.Vector2(u,w))),a=new R.ShapeGeometry(l),f=new R.MeshBasicMaterial({color:e,transparent:!o,opacity:t,depthWrite:o,side:R.DoubleSide});f.userData.base=t,this.mats.push(f);let p=new R.Mesh(a,f);return s==="xz"?(p.rotation.x=Math.PI/2,p.position.y=r):s==="yz"?(p.rotation.y=-Math.PI/2,p.position.x=r):p.position.z=r,i.add(p),p}circle(n,e=[0,0,0],t="ink",s="xz",r=72,i=0,o=Math.PI*2){let l=[];for(let a=0;a<=r;a++){let f=i+(o-i)*(a/r),p=Math.cos(f)*n,u=Math.sin(f)*n;l.push(s==="xz"?[e[0]+p,e[1],e[2]+u]:s==="xy"?[e[0]+p,e[1]+u,e[2]]:[e[0],e[1]+u,e[2]+p])}return this.poly(l,t)}grid(n,e,t,s="faint",r=0,i=0,o=0){let l=[];for(let a=-n/2;a<=n/2+1e-6;a+=t)l.push(i+a,r,o-e/2,i+a,r,o+e/2);for(let a=-e/2;a<=e/2+1e-6;a+=t)l.push(i-n/2,r,o+a,i+n/2,r,o+a);return this.segs(l,s)}dots(n,e,t,s=0){let r=[];for(let i=-n/2;i<=n/2;i+=t)for(let o=-e/2;o<=e/2;o+=t)r.push(i-.04,s,o,i+.04,s,o);return this.segs(r,{c:y.ink,w:1.4,o:.25})}stairs(n,e,t,s,r,i,o,l="green",a=-1){let f=[],p=e,u=t;for(let w=0;w<r;w++)f.push(n-s/2,p,u,n+s/2,p,u),f.push(n-s/2,p,u,n-s/2,p+i,u,n+s/2,p,u,n+s/2,p+i,u),p+=i,f.push(n-s/2,p,u,n+s/2,p,u),f.push(n-s/2,p,u,n-s/2,p,u+a*o,n+s/2,p,u,n+s/2,p,u+a*o),u+=a*o;return this.segs(f,l)}shelf(n,e,t,s=0,r="thin",i=4,o=null){let l=new R.Group;l.position.set(...t),l.rotation.y=s,this.group.add(l);let a=[],f=[],p=e/i;for(let u=0;u<=i;u++)a.push(-n/2,u*p,0,n/2,u*p,0);a.push(-n/2,0,0,-n/2,e,0,n/2,0,0,n/2,e,0);for(let u=0;u<i;u++){let w=-n/2+.05;for(;w<n/2-.05;){let h=p*Q(.55,.85);Pe()>.1&&f.push(w,u*p,0,w,u*p+h,0),w+=Q(.06,.16)}}return this.segs(a,r,l),this.segs(f,o||{c:y.ink,w:.8,o:.35},l),l}contours(n,e,t,s,r,i,o,l="contour",a=0,f=0){let p=[],u=[],w=(t-e)/i,h=(r-s)/i,m=[];for(let g=0;g<=i;g++){m.push([]);for(let E=0;E<=i;E++)m[g].push(n(e+E*w,s+g*h))}o.forEach((g,E)=>{let S=a&&E%a===0?u:p;for(let b=0;b<i;b++)for(let d=0;d<i;d++){let v=[[d,b],[d+1,b],[d+1,b+1],[d,b+1]],k=v.map(([z,P])=>m[P][z]),T=[];for(let z=0;z<4;z++){let P=k[z],O=k[(z+1)%4];if(P<g!=O<g){let L=(g-P)/(O-P),[U,C]=v[z],[D,$]=v[(z+1)%4];T.push([e+(U+(D-U)*L)*w,g+f,s+(C+($-C)*L)*h])}}T.length>=2&&S.push(...T[0],...T[1]),T.length===4&&S.push(...T[2],...T[3])}}),this.segs(p,l),u.length&&this.segs(u,"contourMajor")}person(n,e,t="green",s={}){let r=t==="green"?y.green:t==="yellow"?y.yellow:t==="red"?y.red:t==="ink"?y.ink:y.ghost,i=new R.MeshBasicMaterial({color:r,transparent:!0,opacity:1,side:R.DoubleSide,depthWrite:!0});i.userData.base=t==="ghost"?.6:1,this.mats.push(i);let o=new R.Group;o.position.set(...e),this.group.add(o);let l=new R.Mesh(Nt(n),i),a=(s.h||1.75)/.98;if(l.scale.setScalar(a*Q(.94,1.06)),o.add(l),s.ring===!0&&t!=="ghost"){let f=[],p=s.ringR||.45;for(let u=0;u<40;u++){let w=u/40*Math.PI*2,h=(u+1)/40*Math.PI*2;f.push(Math.cos(w)*p,.01,Math.sin(w)*p,Math.cos(h)*p,.01,Math.sin(h)*p)}this.segs(f,t==="red"?"redDash":t==="green"?"greenThin":"thin",o)}return this.figures.push({g:o,mesh:l,fixed:s.yaw}),o}label(n,e,t=""){return this.labels.push({text:n,pos:new R.Vector3(...e),cls:t}),this}tick(n){return this.ticks.push(n),this}setK(n){this.k=n;for(let e of this.mats)e.opacity=e.userData.base*n;this.group.visible=n>.002}};var Je=ke(Ee());var Zt=(c,n,e)=>{let t=Math.min(1,Math.max(0,(e-c)/(n-c)));return t*t*(3-2*t)},Te=(c,n,e)=>c+(n-c)*e,Ye=(c,n)=>{let e=Math.sin(c*127.1+n*311.7)*43758.5453;return e-Math.floor(e)},mt=(c,n)=>{let e=Math.floor(c),t=Math.floor(n),s=c-e,r=n-t,i=s*s*(3-2*s),o=r*r*(3-2*r),l=Ye(e,t),a=Ye(e+1,t),f=Ye(e,t+1),p=Ye(e+1,t+1);return l+(a-l)*i+(f-l)*o+(l-a-f+p)*i*o},ie={half:20,up:8,upZ0:-18,upZ1:-13,lowZ0:12.5,lowZ1:17.5},x={x0:1.7,x1:7.9,z0:-5.4,z1:4.3,floor:3.6,tier:2.2};function G(c,n){let{up:e,upZ1:t,lowZ0:s}=ie;if(n<=t)return e;if(n>=s)return 0;let r=(n-t)/(s-t),i=e*(1-(.55*r+.45*Zt(.15,.95,r)));return i+=(mt(c*.19+3,n*.19)-.5)*2.4*Math.sin(Math.PI*r),i}function Ie(c){let{up:n,upZ1:e,lowZ0:t}=ie;return c<=e?n:c<x.z0?Te(n,x.floor,(c-e)/(x.z0-e)):c<=x.z1?x.floor:c<t?Te(x.floor,0,(c-x.z1)/(t-x.z1)):0}var yt=(c=.5)=>{let n=[];for(let e=.25;e<ie.up;e+=c)n.push(e);return n};function Le(c,n={}){let{half:e,up:t,upZ0:s,upZ1:r,lowZ0:i,lowZ1:o}=ie;(a=>{let f=[];for(let u of[-e,e]){for(let w=0;w<60;w++){let h=-e+w/60*2*e,m=-e+(w+1)/60*2*e;f.push(u,G(u,h),h,u,G(u,m),m)}f.push(u,-1.2,-e,u,-1.2,e,u,-1.2,-e,u,t,-e,u,-1.2,e,u,0,e)}f.push(-e,-1.2,-e,e,-1.2,-e,-e,t,-e,e,t,-e,-e,-1.2,e,e,-1.2,e,-e,0,e,e,0,e),c.segs(f,a)})(n.edge||"thin"),c.contours(G,-e,e,r,i,90,yt(.5),"contour",4);for(let[a,f,p]of[[s,r,t],[i,o,0]])c.segs([-e,p,a,e,p,a,-e,p,f,e,p,f],"thin"),c.segs([-e,p,(a+f)/2,e,p,(a+f)/2],"ghost");if(c.label("Javakhishvili st.",[-14,t+.6,(s+r)/2],"small"),c.label("Sakanela st. \xB7 embankment",[-12,.6,(i+o)/2],"small"),c.label("\u2192 Mtkvari",[14,.4,e+1.5],"small"),n.context!==!1){let a=[[13.4,6.8,3.6,3,7,.25],[-13.2,6.2,3.1,3.4,5,-.3],[15.5,-6.6,3.4,3.2,13,.12],[-17,-2.8,2.6,2.8,7,.5],[7.4,9.8,2.3,2,5,-.6]];for(let[d,v,k,T,z,P]of a){let O=G(d,v)-.3,L=n.ruins==="bold"?"ink":"ghost";c.box(k,z*.65,T,[d,O,v],L,P,{noBottom:!0,floors:2.4,floorStyle:n.ruins==="bold"?"thin":"faint"}),c.box(k,z*.35,T,[d,O+z*.65,v],n.ruins==="bold"?"dash":"faint",P,{noBottom:!0})}let f=-9.7,p=-9.6,u=G(f,p)-.2,w=n.museum==="bold"?"bold":"thin";c.box(3.7,2.4,2.7,[f,u,p],w,.05);let h=(d,v,k)=>[f+d,u+v,p+k];c.poly([h(-1.85,2.4,-1.35),h(0,3.6,0),h(1.85,2.4,1.35)],w),c.poly([h(1.85,2.4,-1.35),h(0,3.6,0),h(-1.85,2.4,1.35)],w);for(let[d,v,k]of[[16,3.7,21],[11,2.6,15],[-5,4.5,6],[-10.5,2.8,4]])c.box(v,k,2.2,[d,t+.3,-19],"faint");let m=17.4,g=2.3,E=G(m,g),S=18,b=[];for(let d=0;d<S;d+=1.1)b.push(m-.3,E+d,g,m+.3,E+d+1.1,g,m+.3,E+d,g,m-.3,E+d+1.1,g);b.push(m-.3,E,g,m-.3,E+S,g,m+.3,E,g,m+.3,E+S,g),b.push(m+3,E+S,g,m-15,E+S,g,m,E+S+2,g,m-15,E+S,g,m,E+S+2,g,m+3,E+S,g),b.push(m-10,E+S,g,m-10,E+S-6,g),c.segs(b,"faint")}}function qt(c,n={}){let{up:e,upZ1:t,lowZ0:s}=ie,r=x.floor,i=r+x.tier,o=i+x.tier;for(let f of n.sides||[-1,1]){let p=f*x.x0,u=f*x.x1,w=(p+u)/2,h=x.x1-x.x0,m=x.z1-x.z0,g=(x.z0+x.z1)/2;c.box(h,o-r,m,[w,r,g],"ink",0,{floors:x.tier,floorStyle:"ink",fill:y.ink,fillOpacity:n.fillOpacity??.035});let E=[];for(let S=x.z0+1;S<x.z1;S+=1)E.push(p,r,S,p,o,S);if(c.segs(E,"thin"),n.shelves!==!1)for(let S of[r,i])for(let b=x.z0+1.3;b<x.z1-.8;b+=1.6)c.shelf(h*.55,1.5,[u-f*(.5+h*.275),S,b],0,"greenThin",4,{c:y.green,w:.8,o:.5})}c.box(x.x0*2,x.tier,3,[0,i,-.5],"ink",0,{fill:y.green,fillOpacity:.06});let l=[],a=(f,p,u,w)=>{let h=Math.max(1,Math.round((p-f)/.45)),m=(p-f)/h,g=(u-w)/h;for(let E=0;E<h;E++){let S=f+m*E,b=u-g*E;l.push(-1.3,b,S,1.3,b,S,-1.3,b,S,-1.3,b-g,S,1.3,b,S,1.3,b-g,S,-1.3,b-g,S,1.3,b-g,S),l.push(-1.3,b-g,S,-1.3,b-g,S+m,1.3,b-g,S,1.3,b-g,S+m)}};a(t,x.z0,e,x.floor),a(x.z1,s,x.floor,0),c.segs(l,"green"),c.fill([[-1.3,x.z0],[1.3,x.z0],[1.3,x.z1],[-1.3,x.z1]],y.green,.16,"xz",x.floor+.01),c.poly([[-1.3,x.floor,x.z0],[-1.3,x.floor,x.z1]],"green"),c.poly([[1.3,x.floor,x.z0],[1.3,x.floor,x.z1]],"green"),c.box(x.x1-x.x0-1.5,.01,x.z0-t,[(x.x0+x.x1)/2,e,(t+x.z0)/2],"greenThin")}function gt(c,n=6){let e=[];for(let t=0;t<n;t++){let s=c.person(t%3?"walk":"stand",[Q(-.8,.8),0,0],"green",{ringR:.5});e.push({g:s,ph:t/n,sp:Q(.012,.02),dir:t%2?1:-1})}c.tick(t=>{for(let s of e){let r=(s.ph+t*s.sp)%1;s.dir<0&&(r=1-r);let i=Te(ie.upZ1-1,ie.lowZ0+1,r);s.g.position.set(s.g.position.x,Ie(i),i)}})}function wt(){let c={},n=e=>c[e]=new Xe(e);{let e=n("cover"),t=6,s=8.5,r=l=>{let a=[[0,0,-s/2],[l*t,.6,-s/2],[l*t,.6,s/2],[0,0,s/2]];e.poly(a,"ink",!0);let f=[];for(let p=0;p<16;p++){let u=-s/2+1+p*.42,w=Q(.5,1)*(t-1.2);l<0&&f.push(-.6,.06,u,-.6-w,.06+.6*(w/t),u)}e.segs(f,"faint")};r(-1),r(1),e.segs([0,0,-s/2,0,0,s/2],"bold");let i=(l,a)=>3.2*Math.exp(-((l-3.2)**2+(a+.3)**2)/5)+.6;e.contours(i,.4,5.8,-3.8,3.8,50,[.9,1.3,1.7,2.1,2.5,2.9,3.3],"contour");let o=[];for(let l=0;l<=40;l++){let a=l/40,f=Te(1,5.2,a),p=Math.sin(a*5)*1.2;o.push([f,i(f,p)+.05,p])}e.poly(o,"green"),e.person("walk",[3,i(3,.2),.2],"green",{h:.9,ringR:.3}),e.person("stand",[-3.4,.4,1.5],"green",{h:.9,ringR:.3}),e.person("stand",[-1.8,.2,-2.4],"red",{h:.9,ringR:.3}),e.label("BUNDLE SPACE",[-3,.5,-s/2-.8],"title"),e.setView([7,9,11],[.4,.6,0])}{let e=n("name"),t=22,s=13;e.box(.6,s,t,[-4,0,-t/2+4],"ink",0,{fill:y.ink,fillOpacity:.022});let r=[];for(let i=4;i<s-1;i+=2.2)for(let o=-16;o<2;o+=3.2)r.push([o,i]);for(let[i,o]of r.filter(()=>Pe()<.45))e.poly([[-3.65,o,i],[-3.65,o,i+1.8],[-3.65,o+1.2,i+1.8],[-3.65,o+1.2,i]],"greenThin",!0);e.box(.6,s+4,t,[4,0,-t/2+4],"pink",0,{fill:y.pink,fillOpacity:.12}),e.fill([[-3.7,-14],[0,-14],[0,4],[-3.7,4]],y.green,.12,"xz",.01),e.poly([[0,0,-14],[0,0,4]],"dash"),e.segs([-3.7,0,4,3.7,0,4],"thin"),e.person("stand",[-2,0,1.5],"green"),e.person("walk",[2.2,0,-1],"red"),e.label("public in nature",[-2,2.6,1.5],"green"),e.label("public in name",[2.2,2.6,-1],"red"),e.setView([1,3.2,17],[0,5,-6])}{let e=n("enclosed");e.dots(36,14,1.5),e.box(7,9,7,[-13,0,0],"ink",0,{floors:3,fill:y.ink,fillOpacity:.022}),e.poly([[-11.6,0,3.52],[-11.6,2.4,3.52],[-10.4,2.4,3.52],[-10.4,0,3.52]],"red"),e.person("stand",[-11,0,6],"red"),e.box(9,6,8,[0,4.2,0],"ink",0,{floors:3,fill:y.ink,fillOpacity:.022});for(let[t,s]of[[-4,-3.5],[4,-3.5],[-4,3.5],[4,3.5]])e.segs([t,0,s,t,4.2,s],"ink");e.fill([[-6,-5],[6,-5],[6,5],[-6,5]],y.green,.14,"xz",.01),e.poly([[-17,.02,0],[17,.02,0]],"greenDash"),e.person("walk",[-2,0,1],"green"),e.person("sit",[1.5,0,-1.5],"green"),e.person("stand",[3,0,2],"green"),e.person("walk",[.5,0,3.5],"green"),e.poly([[9,0,-5],[17,0,-5],[17,0,5],[9,0,5]],"dash",!0),e.person("stand",[12,0,1],"green"),e.person("walk",[14.5,0,-2],"green"),e.label("building",[-13,10.2,0]),e.label("intermediate model",[0,11.4,0],"green"),e.label("public space",[13,.6,5.5]),e.setView([6,14,34],[0,3.5,0])}{let e=n("agents");e.box(16,11,.6,[0,0,-3],"ink",0,{fill:y.ink,fillOpacity:.022}),e.circle(3.2,[3,6.5,-2.65],"ink","xy"),e.circle(3.2,[3,6.5,-2.65],{c:y.pink,w:4,o:.5},"xy",72,-.6,1.2),e.fill(Array.from({length:48},(t,s)=>[3+Math.cos(s/48*6.283)*3.2,6.5+Math.sin(s/48*6.283)*3.2]),y.pink,.16,"xy",-2.66),e.poly([[2.3,3.3,-2.64],[2.3,5.6,-2.64],[3.5,5.6,-2.64],[3.5,3.3,-2.64]],"ink",!0);for(let t=0;t<4;t++)e.box(16,.45,1.1,[0,t*.45,1.6-t*1.1],t===3?"green":"greenThin",0,{noBottom:t>0});e.person("sit",[-5,.45,2.05],"green"),e.person("sit",[-3.8,.9,.95],"green"),e.person("sit",[-1.5,1.35,-.15],"green"),e.person("sit",[4.2,.9,.95],"green"),e.person("stand",[6.2,0,3.6],"green"),e.person("walk",[-6.5,0,4],"green"),e.label("sit on its edge",[-3.8,3.8,1]),e.label("a pathway",[-6.5,2.6,4.5]),e.label("a play inside",[3,10.4,-2.6],"red"),e.setView([-6,6,22],[0,4,0])}{let e=n("requisites");e.dots(20,26,1.5),e.box(8,8,8,[0,2.2,-6],"ink",0,{fill:y.ink,fillOpacity:.022}),e.segs([-2,0,-2,-2,2.2,-2,2,0,-2,2,2.2,-2],"ink"),e.fill([[-2,4.2],[2,4.2],[2,8.2],[-2,8.2]],y.pink,.35,"xy",-1.98),e.poly([[-2,4.2,-1.98],[2,4.2,-1.98],[2,8.2,-1.98],[-2,8.2,-1.98]],"red",!0),[["knowledge",7.5],["interest",4.5],["belonging",1.5]].forEach(([s,r],i)=>{let o=4.2-i*.6,l=3.6-i*.3;e.poly([[-o/2,0,r],[-o/2,l,r],[o/2,l,r],[o/2,0,r]],i===2?"redDash":"dash"),e.label(s,[o/2+.4,l,r],i===2?"red small":"small")}),e.person("stand",[0,0,10],"red"),e.person("walk",[-.4,0,3],"ink",{ring:!1}),e.person("stand",[-6,0,9],"ghost"),e.person("walk",[6.5,0,7],"ghost"),e.label("logical",[-5.5,4.6,6.5],"small"),e.label("sensual",[-5.5,3.6,1.5],"small"),e.setView([13,7,19],[0,3,0])}{let e=n("inclusion");for(let t of[-1,1])e.box(6,12,10,[t*7.5,0,0],"ink",0,{floors:4,floorStyle:"ink",fill:y.green,fillOpacity:.07}),e.shelf(4.2,2,[t*7.5,4,-4.9],0,"greenThin",3,{c:y.green,w:.8,o:.5});e.box(9,.5,10,[0,4,0],"ink"),e.fill([[-4.5,-5],[4.5,-5],[4.5,5],[-4.5,5]],y.green,.12,"xz",4.51);for(let t of[-2.2,2.2])for(let s of[-3.5,0,3.5])e.segs([t,0,s,t,4,s],"thin");e.segs([-4.5,0,-12,-4.5,0,12,4.5,0,-12,4.5,0,12],"thin"),e.segs([0,0,-12,0,0,12],"ghost"),e.fill([[-4.5,-12],[4.5,-12],[4.5,12],[-4.5,12]],y.ink,.05,"xz",0),[[-1,4.5,1,"stand"],[1.5,4.5,-2,"walk"],[3,4.5,2,"stand"],[-1.5,0,4,"walk"],[1.2,0,7,"walk"],[-7,0,3,"stand"],[-8.5,4,2,"sit"],[7.5,8,2,"stand"],[8,0,2.5,"walk"],[6.5,4,3,"sit"],[-7.5,12,1,"walk"],[7,12,-1,"stand"]].forEach(([t,s,r,i])=>e.person(i,[t,s,r],"green")),e.label("no line between building and street",[0,13.6,0],"green"),e.setView([3,9,30],[0,5,0])}{let e=n("threshold");e.box(8,9,8,[0,0,-2],"bold",.5,{fill:y.ink,fillOpacity:.04}),e.box(8,9,8,[0,-9,-2],{c:y.ink,w:1,o:.18,d:!0},.5);let t=[];for(let[o,l]of[[-4,-4],[4,-4],[4,4],[-4,4]]){let a=Math.cos(.5),f=Math.sin(.5),p=o*a+l*f,u=-o*f+l*a-2;t.push(p,9,u,p,34,u)}e.segs(t,"pink"),e.fillBox(8,25,8,[0,9,-2],y.pink,.1).rotation.y=.5;let s=[],r=Math.cos(.5),i=Math.sin(.5);for(let[o,l]of[[-5.5,-5.5],[5.5,-5.5],[5.5,5.5],[-5.5,5.5],[-5.5,-5.5]])s.push([o*r+l*i,.02,-o*i+l*r-2]);e.poly(s,"redDash"),e.person("stand",[.8,0,6.5],"red",{yaw:Math.PI}),e.label("museum",[1,9.8,2],"big"),e.label("visual consumption only",[-6,1.2,6],"red small"),e.setView([-3,2.2,21],[0,6.5,-2])}{let e=n("cities");e.grid(30,14,1,"faint"),e.box(18,.45,.7,[0,0,-3],"ink"),e.box(18,5,.3,[0,0,-4.2],"thin",0,{fill:y.ink,fillOpacity:.022});for(let s=0;s<11;s++)e.person("sit",[-8+s*1.6,.45,-3.1],"yellow",{ring:!1});[["walk","walk"],["stand","stand"],["sit","sit"],["stand","watch"],["stand","listen"],["talk","talk"]].forEach(([s,r],i)=>{let o=-11+i*4.4;e.person(s,[o,0,2.5],"yellow"),s==="sit"&&e.box(1,.45,.6,[o,0,2.5],"thin"),r==="talk"&&e.person("stand",[o+.9,0,2.5],"yellow",{ring:!1}),r==="watch"&&e.poly([[o,1.6,2.5],[o+3,1.2,8]],"yellowDash"),e.label(r,[o,-.1,4.2],"small")}),e.label("5 km/h",[12,.6,7],"big"),e.poly([[-14,.02,6.5],[10,.02,6.5]],"dash"),e.segs([10,.02,6.5,9.3,.02,6.1,10,.02,6.5,9.3,.02,6.9],"ink"),e.setView([4,7,21],[0,1.6,0])}{let e=n("access");e.dots(26,20,1.5),e.box(10,4,6,[0,0,-4],"ink",0,{fill:y.ink,fillOpacity:.022}),e.box(11,4.5,9,[-.5,4,-2.5],"ink",0,{fill:y.ink,fillOpacity:.022}),e.box(4.5,4,5.5,[2.2,8.5,-4],"thin");for(let t of[-5.8,4.8])e.segs([t,0,1.9,t,4,1.9],"ink");e.fill([[-5.8,-1],[4.8,-1],[4.8,2],[-5.8,2]],y.green,.22,"xz",.01),e.poly([[-5.8,.02,-1],[4.8,.02,-1],[4.8,.02,2],[-5.8,.02,2]],"greenDash",!0),e.box(9,.45,.6,[-.5,0,-.6],"greenThin"),[-4,-3,-2.2,-1,.3,1.2].forEach(t=>e.person("sit",[t,.45,-.7],"green",{ring:!1})),e.person("stand",[2.8,0,1],"green"),e.person("stand",[3.5,0,1.2],"green"),e.person("walk",[-8,0,6],"ghost"),e.person("walk",[7,0,7],"ghost"),e.label("public",[-9,.4,7]),e.label("in-between",[-.5,.4,2.8],"green"),e.label("public",[9,.4,7]),e.setView([9,6,20],[0,3.5,0])}{let e=n("tube"),t=34,s=6,r=2.4,i=2.1,o=[],l=[];for(let h=-t/2;h<=t/2+.01;h+=1.7){let m=Math.abs(Math.abs(h)-t/2)<.9?l:o;for(let g=0;g<48;g++){let E=g/48*Math.PI*2,S=(g+1)/48*Math.PI*2;m.push(h,s+r+Math.sin(E)*r,Math.cos(E)*i,h,s+r+Math.sin(S)*r,Math.cos(S)*i)}}e.segs(o,{c:y.ink,w:1,o:.4}),e.segs(l,"ink");let a=[];for(let h of[.35,1.2,1.95,2.8,Math.PI+.35,Math.PI+2.8])a.push(-t/2,s+r+Math.sin(h)*r,Math.cos(h)*i,t/2,s+r+Math.sin(h)*r,Math.cos(h)*i);e.segs(a,"thin"),e.segs([-t/2,s,-1.6,t/2,s,-1.6,-t/2,s,1.6,t/2,s,1.6],"ink"),e.fill([[-t/2,-1.6],[t/2,-1.6],[t/2,1.6],[-t/2,1.6]],y.green,.12,"xz",s+.01);for(let h=-t/2+1.5;h<t/2-1;h+=1.6)for(let m of[-1.2,1.2])Pe()<.8&&e.box(1.1,Q(.9,1.6),.7,[h,s,m],{c:y.ink,w:.9,o:.6});let f=[];for(let h=0;h<6;h++){let m=-9+h*3.6;f.push(m-.5,0,-14,m-.5,0,14,m+.5,0,-14,m+.5,0,14)}e.segs(f,"thin");let p=[];for(let h=-14;h<=14;h+=.9)p.push(-10.5,0,h,10.5,0,h);e.segs(p,"faint");let u=[];for(let h of[-1,1]){let g=s/14,E=.5;for(let S=0;S<14;S++){let b=h*(t/2+S*E),d=s-S*g;u.push(b,d,-1.2,b,d,1.2,b,d,-1.2,b,d-g,-1.2,b,d,1.2,b,d-g,1.2,b,d-g,-1.2,b+h*E,d-g,-1.2,b,d-g,1.2,b+h*E,d-g,1.2,b,d-g,-1.2,b,d-g,1.2)}}e.segs(u,"ink");let w=[];for(let h=0;h<9;h++)w.push({g:e.person(h%2?"walk":"stand",[0,s,Q(-.5,.5)],"green",{ringR:.4}),ph:Pe(),sp:Q(.01,.02)*(h%2?1:-1)});e.tick(h=>{for(let m of w)m.g.position.x=-t/2+1+((m.ph+h*m.sp)%1+1)%1*(t-2)}),e.label("station square",[-t/2-6,.6,3],"small"),e.label("nadzaladevi",[t/2+6,.6,3],"small"),e.label("177 m",[0,s+r*2+1.6,0],"big"),e.segs([-t/2,s+r*2+.8,0,t/2,s+r*2+.8,0,-t/2,s+r*2+.4,0,-t/2,s+r*2+1.2,0,t/2,s+r*2+.4,0,t/2,s+r*2+1.2,0],"dash"),e.setView([10,14,34],[0,4.5,0])}{let e=n("bellinzona"),t=(a,f)=>Math.max(0,9*Math.exp(-((f+16)**2)/50)+3*mt(a*.15,f*.15)+.25*(a-6)*(a>6?1:0));e.contours(t,-6,30,-30,10,80,[.8,1.6,2.4,3.2,4,4.8,5.6,6.4,7.2,8,8.8,9.6],"contour",3);for(let[a,f,p,u,w]of[[-14,-6,4,5,9],[-19,-1,4,4,13],[-13,4,4,4,7],[-20,7,4,5,10],[-18,-10,4,4,6]])e.box(p,w,u,[a,0,f],"faint");let s=3.2,r=-11,i=24;e.box(i-r,.3,2.4,[(r+i)/2,s,0],"ink"),e.fill([[r,-1.2],[i,-1.2],[i,1.2],[r,1.2]],y.green,.16,"xz",s+.31);let o=[];for(let a=r;a<=i;a+=2.5)o.push(a,s+.3,-1.2,a,s+3,-1.2,a,s+3,-1.2,a,s+3,1.2,a,s+.3,1.2,a,s+3,1.2,a,0,0,a,s,0);o.push(r,s+3,-1.2,i,s+3,-1.2,r,s+3,1.2,i,s+3,1.2),e.segs(o,"greenThin");let l=[];for(let a=0;a<5;a++)l.push({g:e.person("walk",[0,s+.3,Q(-.5,.5)],"green",{ringR:.4}),ph:a/5,sp:.012*(a%2?1:-1)});e.tick(a=>{for(let f of l)f.g.position.x=r+1+((f.ph+a*f.sp)%1+1)%1*(i-r-2)}),e.label("city",[-17,14,0]),e.label("Ticino valley",[24,1,6]),e.label("the walkway",[6,7.6,0],"green"),e.setView([4,18,34],[3,2,-3])}{let e=n("bundle");for(let s of[-1,1])for(let r=-26;r<6;r+=4)e.shelf(4,9,[s*2.2,0,r],s*Math.PI/2,"thin",9,{c:y.ink,w:.7,o:.22});e.fill([[-1.5,-28],[1.5,-28],[1.5,6],[-1.5,6]],y.green,.2,"xz",.01),e.poly([[-1.5,.02,-28],[-1.5,.02,6]],"green"),e.poly([[1.5,.02,-28],[1.5,.02,6]],"green");for(let[s,r,i]of[[-8,3,16],[-5,2.5,22],[6,3,18],[9,3,12],[-11,3,11],[12,3,20]])e.box(r,i,3,[s,0,-40],"faint");e.circle(7,[-3.2,.03,0],"dash"),e.circle(7,[3.2,.03,0],"dash"),e.label("public building",[-7,.4,7.5],"small"),e.label("infrastructure",[7,.4,7.5],"small"),e.label("bundle space",[0,.4,4.5],"green");let t=e.person("walk",[0,0,-4],"green");e.tick(s=>{t.position.z=4-s*.9%30}),e.person("stand",[.4,0,-14],"green"),e.setView([-7,5,15],[0,4.5,-9]),e.fit=.42}{let e=n("site");Le(e),e.label("the void in the centre",[0,6,0],"small"),e.setView([30,26,40],[0,2,0]),e.fit=.66}{let e=n("swing");Le(e,{ruins:"bold"}),e.label("demolished since 1952 \xB7 stopped 2008",[14,12,6],"red small"),e.person("stand",[9,G(9,4),4],"ghost"),e.person("walk",[-6,G(-6,2),2],"ghost"),e.setView([36,14,26],[2,3,0]),e.fit=.66}{let e=n("remembrance");Le(e,{museum:"bold"}),e.label("Mikheil Javakhishvili house-museum \xB7 1900\u20131937",[-9.7,G(-9.7,-9.6)+5,-9.6]),e.person("stand",[-7.4,G(-7.4,-8),-8],"green"),e.setView([-20,13,10],[-9,5,-9]),e.fit=.5}{let e=n("newpath");Le(e);let t=[[0,ie.up+.15,-15.5],[0,Ie(-13)+.15,-13]];for(let s=-12;s<=12.5;s+=.5)t.push([0,Ie(s)+.15,s]);t.push([0,.15,15],[9,.15,15]),e.poly(t,"green"),e.poly(t.map(([s,r,i])=>[s,r+.02,i]),{c:y.green,w:8,o:.18}),gt(e,5),e.label("new convenient axis",[1.5,9.5,-10],"green"),e.setView([24,20,30],[0,3,0]),e.fit=.66}{let e=n("masterplan");Le(e,{context:!0});let t=[[-8.5,-13],[8.5,-13],[8.5,12.5],[-8.5,12.5]].map(([i,o])=>[i,G(i,o)+.1,o]),s=[];for(let i=0;i<4;i++){let[o,,l]=t[i],[a,,f]=t[(i+1)%4];for(let p=0;p<20;p++){let u=p/20,w=(p+1)/20,h=Te(o,a,u),m=Te(l,f,u),g=Te(o,a,w),E=Te(l,f,w);s.push(h,G(h,m)+.1,m,g,G(g,E)+.1,E)}}e.segs(s,"redDash"),e.label("the plot \xB7 2500 m\xB2",[8.5,7,-13],"red");let r=[];for(let i=-15.5;i<=15;i+=.5)r.push([0,Math.max(Ie(i),G(0,i))+.15,i]);e.poly(r,"green"),e.setView([.01,62,6],[0,0,0])}{let e=n("curtains"),t=34,s=[],r=[],i=[];for(let o=-t/2;o<=t/2;o+=1.6)s.push(o,0,0,o,2.6,0,o,0,2.2,o,2.8,2.2),r.push(o,2.6,-.2,o,2.85,2.4);r.push(-t/2,2.6,-.2,t/2,2.6,-.2,-t/2,2.85,2.4,t/2,2.85,2.4,-t/2,2.72,1.1,t/2,2.72,1.1),e.segs(s,"ink"),e.segs(r,"thin");for(let o=-t/2;o<t/2;o+=Q(.9,1.5)){let l=Q(.6,1.1),a=Q(.8,1.4),f=Q(.6,1.1);i.push(o,f,2.2,o+l,f,2.2,o+l,f,2.2,o+l,f+a,2.2,o+l,f+a,2.2,o,f+a,2.2,o,f+a,2.2,o,f,2.2)}e.segs(i,{c:y.ink,w:.8,o:.4}),e.fill([[-t/2,0],[t/2,0],[t/2,2.2],[-t/2,2.2]],y.ink,.05,"xz",.01),e.segs([-t/2,0,-3.5,t/2,0,-3.5,-t/2,0,-1,t/2,0,-1],"ghost"),e.person("walk",[3,0,1.1],"green"),e.person("walk",[-6,0,1.2],"ghost"),e.fill([[8.5,0],[t/2,0],[t/2,2.2],[8.5,2.2]],y.green,.2,"xz",.02),e.label("\u201Ctemporary\u201D cover",[-10,3.6,1]),e.label("rekindled",[13,.5,3.4],"green"),e.setView([-19,2.1,-1.5],[6,1.4,1.3]),e.fit=.2}{let e=n("hill");Le(e);let t=o=>{let l=new Je.CatmullRomCurve3(o.map(([f,p])=>new Je.Vector3(f,0,p))),a=l.getPoints(120).map(f=>[f.x,G(f.x,f.z)+.12,f.z]);return e.poly(a,"purple"),l},s=t([[10.3,12.2],[9.4,9.1],[11.7,4.6],[9.7,.6],[11.1,-4.6],[9.4,-9.7],[10.3,-12.9]]),r=t([[-5.7,12.2],[-7.4,8.6],[-9.4,4.9],[-7.4,.6],[-8.9,-4],[-6.9,-7.4],[-4.6,-12.9]]);t([[11.1,-4.6],[14.3,-1.7],[18.3,-2.6]]);let i=[[s,.1],[s,.55],[r,.3],[r,.8]].map(([o,l],a)=>({g:e.person(a%2?"walk":"stand",[0,0,0],"green",{ringR:.5}),c:o,ph:l}));e.tick(o=>{for(let l of i){let a=l.c.getPoint((l.ph+o*.012)%1);l.g.position.set(a.x,G(a.x,a.z),a.z)}}),e.label("footstep-carved paths",[11,7,-4],"small"),e.setView([32,16,30],[2,3,0]),e.fit=.66}{let e=n("program");[["served","green",[["lobby",5,4],["book library",7,5],["reading",5,4],["media room",3.5,3],["kids area",3.5,3],["terrace",5,3]]],["servant","ink",[["reception",3,2.5],["wardrobe",2.5,2.5],["offices",4,3],["archive",4,3],["storage",3,2.5]]],["service","ghost",[["HVAC",3,3],["generator",3,3]]]].forEach(([s,r,i],o)=>{let l=(2-o)*4.6,a=-12;i.forEach(([f,p,u],w)=>{let h=w%2*1.5-.75;e.box(p,2,u,[a+p/2,l,h],r==="green"?"green":r,0,r==="green"?{fill:y.green,fillOpacity:.1}:{}),e.label(f,[a+p/2,l+2.6,h],r==="green"?"green small":"small"),a+=p+.8}),e.label(s,[-15.5,l+1,0],"big"),e.segs([-13,l,0,-14.5,l,0],"thin")}),e.person("stand",[-8.5,9.2,.5],"green"),e.person("sit",[3,9.2,-.3],"green"),e.person("walk",[10,9.2,.5],"green"),e.setView([4,14,30],[0,5,0]),e.fit=1.1}{let e=n("section"),t=[];for(let s=-20;s<=20;s+=.5)t.push([s,Math.min(G(0,s),s>ie.upZ1&&s<ie.lowZ0?Ie(s):99)]);e.fill([...t,[20,-3],[-20,-3]],y.ink,.92,"yz",.01,e.group,!0),e.poly(t.map(([s,r])=>[0,r,s]),"bold"),e.contours(G,1.4,20,-20,20,70,yt(1),"contour"),qt(e,{shelves:!0,fillOpacity:.02,sides:[1]}),gt(e,6);for(let[s,r,i,o]of[[4.5,x.floor+x.tier,-2,"sit"],[5.5,x.floor,2,"stand"],[4,x.floor,-1,"sit"],[-.3,x.floor+x.tier,-.5,"stand"],[5,x.floor+2*x.tier,0,"sit"]])e.person(o,[s,r,i],"green");e.label("Javakhishvili st.",[0,ie.up+1.2,-17],"small"),e.label("embankment",[0,1,16],"small"),e.label("library over and under the path",[0,x.floor+x.tier*2+1.6,-.5],"green"),e.setView([-34,9,4],[0,4,0])}return c}var Xt=[5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49],Ce={};for(let c of Xt)Object.defineProperty(Ce,c,{enumerable:!0,get:()=>(window.THESIS_PAGES||[])[c-1]||"data:,"});var re=[{pdf:1,scene:"cover",title:"Bundle Space"},{pdf:3,scene:"cover",title:"Table of content"},{pdf:4,scene:"name",title:"Name vs Nature",page:1},{pdf:6,scene:"enclosed",title:"Public buildings as enclosed public spaces",page:3},{pdf:8,scene:"agents",title:"Agents of experience",page:5},{pdf:10,scene:"requisites",title:"Senseless requisites",page:7},{pdf:12,scene:"inclusion",title:"Inclusion through indifference",page:9},{pdf:14,scene:"threshold",title:"Thresdoesn\u2019thold",page:11},{pdf:16,scene:"cities",title:"Cities for who?",page:13},{pdf:18,scene:"cities",title:"Cities for who?",page:15},{pdf:20,scene:"access",title:"Accessibility vs relevancy",page:17},{pdf:22,scene:"access",title:"Accessibility vs relevancy",page:19},{pdf:24,scene:"tube",title:"\u201CPerekhadnoi\u201D",page:21},{pdf:26,scene:"bellinzona",title:"Bellinzona bathhouse",page:23},{pdf:28,scene:"bundle",title:"Bundle space",page:25},{pdf:30,scene:"bundle",title:"Bundle space",page:27},{pdf:32,scene:"site",title:"Project \xB7 Sakanela street library",page:29},{pdf:34,scene:"swing",title:"Swing, swept",page:31},{pdf:36,scene:"remembrance",title:"In remembrance",page:33},{pdf:38,scene:"newpath",title:"New path unlocked",page:35},{pdf:40,scene:"masterplan",title:"Masterplan \xB7 1:1000",page:37},{pdf:42,scene:"curtains",title:"Pulling the curtains",page:39},{pdf:44,scene:"hill",title:"Hill climb",page:41},{pdf:46,scene:"program",title:"Program breakdown",page:43},{pdf:48,scene:"section",title:"Section 1-1 \xB7 1:500",page:45},{pdf:50,scene:"cover",title:"Bibliography",page:47}];for(let c of re)Ce[c.pdf+1]&&(c.img=c.pdf+1);var V=ke(Ee());function Yt(c){let n=new Map(c.figures.map((i,o)=>[i.mesh,i])),e=new Set(c.figures.map(i=>i.g)),t={L:[],F:[],P:[],G:[]};c.group.traverse(i=>{i!==c.group&&(i.isLineSegments2?t.L.push(i):i.isMesh&&n.has(i)?t.P.push(n.get(i)):i.isMesh?t.F.push(i):i.isGroup&&!e.has(i)&&t.G.push(i))});let s=(i,o)=>i+String(o+1).padStart(3,"0"),r=[];for(let i of["L","F","P","G"])t[i].forEach((o,l)=>{r.push({kind:i,name:s(i,l),obj:o})});return r}function Jt(c){let n=c.geometry.attributes.instanceStart,e=c.geometry.attributes.instanceEnd,t=[];for(let s=0;s<n.count;s++)t.push(n.getX(s),n.getY(s),n.getZ(s),e.getX(s),e.getY(s),e.getZ(s));return t}function xt(c){let n=2166136261;for(let e=0;e<c.length;e++)n^=Math.round(c[e]*100)|0,n=Math.imul(n,16777619)>>>0;return c.length+":"+n.toString(36)}function Qt(c){let n=c.geometry,e=n.attributes.position,t=n.index,s=[],r=t?t.count:e.count;for(let i=0;i<r;i++){let o=t?t.getX(i):i;s.push(e.getX(o),e.getY(o),e.getZ(o))}return s}function bt(c){let n=[];for(let e of c){let t=e.map(l=>new V.Vector3(...l));if(t.length>3&&t[0].distanceTo(t[t.length-1])<1e-6&&t.pop(),t.length<3)continue;let s=new V.Vector3;for(let l=0;l<t.length;l++){let a=t[l],f=t[(l+1)%t.length];s.x+=(a.y-f.y)*(a.z+f.z),s.y+=(a.z-f.z)*(a.x+f.x),s.z+=(a.x-f.x)*(a.y+f.y)}s.normalize();let r=new V.Vector3().crossVectors(Math.abs(s.y)<.9?new V.Vector3(0,1,0):new V.Vector3(1,0,0),s).normalize(),i=new V.Vector3().crossVectors(s,r),o=t.map(l=>new V.Vector2(l.dot(r),l.dot(i)));for(let[l,a,f]of V.ShapeUtils.triangulateShape(o,[]))n.push(...t[l].toArray(),...t[a].toArray(),...t[f].toArray())}return n}var Et=(c,n,e)=>{c.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!1);let t=new V.Matrix4().copy(n.matrixWorld).invert().multiply(c.matrixWorld).invert(),s=new V.Vector3,r=new Array(e.length);for(let i=0;i<e.length;i+=3)s.set(e[i],e[i+1],e[i+2]).applyMatrix4(t),r[i]=s.x,r[i+1]=s.y,r[i+2]=s.z;return r};function vt(c,n){if(n)for(let[e,t]of Object.entries(n)){let s=c[e];if(!s)continue;t.view&&(s.setView(t.view.pos,t.view.target),s.view.fromRhino=!0);let r=new Map(Yt(s).map(o=>[o.name,o]));for(let[o,l]of Object.entries(t.objects||{})){let a=r.get(o);if(!a){console.warn("rhino edit: no",e,o);continue}if(l.fp){let f=a.kind==="L"?xt(Jt(a.obj)):a.kind==="F"?xt(Qt(a.obj)):null;if(f&&f!==l.fp){console.warn("rhino edit skipped, the drawing code changed since the export:",e,o);continue}}if(l.hide){a.kind==="P"?(a.obj.g.visible=!1,a.obj.g.removeFromParent(),s.figures.splice(s.figures.indexOf(a.obj),1)):a.obj.removeFromParent();continue}if(a.kind==="L"){if(l.pos&&(a.obj.geometry.setPositions(Et(a.obj,s.group,l.pos)),a.obj.computeLineDistances()),l.style){let f=s.mat(t.styles[l.style]);a.obj.material=f}}else if(a.kind==="F"){if(l.loops&&(l.tri=bt(l.loops)),l.tri){let f=new V.BufferGeometry;f.setAttribute("position",new V.Float32BufferAttribute(Et(a.obj,s.group,l.tri),3)),a.obj.geometry=f}if(l.fill){let f=t.styles[l.fill];a.obj.material.color.setHex(f.c),a.obj.material.opacity=a.obj.material.userData.base=f.o}}else if(a.kind==="P"){let f=a.obj;if(l.move){let p=new V.Vector3(...l.move);f.g.parent.updateWorldMatrix(!0,!1),s.group.updateWorldMatrix(!0,!1),p.applyMatrix4(s.group.matrixWorld).applyMatrix4(new V.Matrix4().copy(f.g.parent.matrixWorld).invert()),f.g.position.copy(p)}l.scale&&f.mesh.scale.multiplyScalar(l.scale),l.tone&&f.mesh.material.color.setHex(y[l.tone]??y.ink),l.yaw!==void 0&&(f.yawRhino=l.yaw)}}let i=()=>{if(t.view)for(let o of s.figures)o.fixed===void 0&&(o.fixed=o.yawRhino||0)};for(let o of t.add||[])if(o.kind==="L")s.segs(o.pos,t.styles[o.style]);else if(o.kind==="F"){let l=t.styles[o.fill],a=new V.MeshBasicMaterial({color:l.c,transparent:!0,opacity:l.o,depthWrite:!1,side:V.DoubleSide});a.userData.base=l.o,s.mats.push(a);let f=new V.BufferGeometry;f.setAttribute("position",new V.Float32BufferAttribute(o.loops?bt(o.loops):o.tri,3)),s.group.add(new V.Mesh(f,a))}else o.kind==="P"&&(s.person(o.pose,o.at,o.tone),s.figures[s.figures.length-1].mesh.scale.setScalar(o.sc),s.figures[s.figures.length-1].s0=o.sc,s.figures[s.figures.length-1].yawRhino=o.yaw||0);i()}}function St(c){for(let n of Object.values(c)){n.view.fromRhino=!0;for(let e of n.figures)e.fixed===void 0&&(e.fixed=e.yawRhino||0)}}var Ue=ke(Ee()),nt=1,Mt=()=>((nt=nt*16807%2147483647)-1)/2147483646,ae=(c,n)=>c+(n-c)*Mt();function kt(c,n,e=1){let t=c.geometry.attributes.instanceStart,s=c.geometry.attributes.instanceEnd;if(!t||!t.count)return;nt=9973*e+17;let r=1/n,i=.35*r,o=1.6*r,l=new Ue.Vector3,a=new Ue.Vector3,f=new Ue.Vector3,p=new Ue.Vector3,u=new Ue.Vector3,w=[],h=!!(c.material&&c.material.dashed),m=(g,E,S,b,d,v,k,T)=>{f.subVectors(E,g);let z=f.length();if(z<1e-9)return;f.divideScalar(z),p.set(0,1,0).cross(f),p.lengthSq()<1e-4&&p.set(1,0,0).cross(f),p.normalize(),u.crossVectors(f,p).normalize();let P=b-v/z,O=d+k/z,L=Math.max(1,Math.min(28,Math.ceil((O-P)*z/(.45*r)))),U=null;for(let C=0;C<=L;C++){let D=P+(O-P)*(C/L),$=Math.sin(Math.PI*Math.min(1,Math.max(0,C/L))),J=S*$*Math.sin(T+D*5.1),K=S*.6*$*Math.sin(T*1.7+D*3.3),ce=g.x+f.x*D*z+p.x*J+u.x*K,Re=g.y+f.y*D*z+p.y*J+u.y*K,Se=g.z+f.z*D*z+p.z*J+u.z*K;U&&w.push(U[0],U[1],U[2],ce,Re,Se),U=[ce,Re,Se]}};for(let g=0;g<t.count;g++){l.set(t.getX(g),t.getY(g),t.getZ(g)),a.set(s.getX(g),s.getY(g),s.getZ(g));let E=l.distanceTo(a);if(E<i){w.push(l.x,l.y,l.z,a.x,a.y,a.z);continue}let S=Math.min(E*.012,.05*r)*ae(.6,1.2),b=h?0:Math.min(E*.06,.22*r);if(m(l,a,S,0,1,b*ae(.2,1),b*ae(.2,1),ae(0,6.28)),!h&&E>o&&Mt()<.75){let d=Math.min(E*.006,.03*r),v=l.clone().addScaledVector(p,d*ae(-1,1)),k=a.clone().addScaledVector(p,d*ae(-1,1));m(v,k,S*1.6,ae(.02,.18),ae(.8,1),b*ae(0,.6),b*ae(0,.6),ae(0,6.28))}}c.geometry.setPositions(w),c.computeLineDistances()}var zt={name:{objects:{L003:{pos:[-3.65,4,-3.2,-3.65,4,-1.4,-3.65,4,-1.4,-3.65,5.2,-1.4,-3.65,5.2,-1.4,-3.65,5.2,-3.2,-3.65,5.2,-3.2,-3.65,4,-3.2,-3.7,-.0019,-3.4098,-3.7,-.0019,1.1335,-3.7,-.0019,1.1335,-3.7,2.444,1.1335,-3.7,2.444,1.1335,-3.7,2.444,-3.4098,-3.7,2.444,-3.4098,-3.7,-.0019,-3.4098,-3.7,.0015,-13.4109,-3.7,.0015,-8.8677,-3.7,.0015,-8.8677,-3.7,2.4475,-8.8677,-3.7,2.4475,-8.8677,-3.7,2.4475,-13.4109,-3.7,2.4475,-13.4109,-3.7,.0015,-13.4109],fp:"24:1xm46jh"},L012:{pos:[0,0,-20.4949,0,0,6.4949],fp:"6:vbkoh1"},L013:{hide:1,fp:"6:1xxhbax"},F003:{loops:[[[-3.7,-.0022,4],[0,-.0022,4],[0,0,-18],[-3.7,0,-18],[-3.7,-.0022,4]]],fp:"18:1c5hez"}},add:[],styles:{ink:{c:1315860,w:1.6},greenThin:{c:3126555,w:1.4},pink:{c:15634082,w:1.6,d:!0,ds:.4,gs:.3},"fill green 12%":{c:3126555,o:.12},"fill pink 12%":{c:15634082,o:.12},dash:{c:1315860,w:1.2,d:!0,o:.75},"fill ink 2%":{c:1315860,o:.02}},view:{pos:[5.8961,19.8197,17],target:[0,5,-6]}}};var le=10,_e=c=>Math.min(1,Math.max(0,c)),We=c=>c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2,Kt=c=>1+(1.7+1)*Math.pow(c-1,3)+1.7*Math.pow(c-1,2),te={frame:[0,.9],image:[.55,1.6],lines:[.9,3.6],fills:[2.8,3.9],people:[3.1,4.2],rays:[3.5,4.7],out:.6},Oe=(c,[n,e])=>_e((c-n)/(e-n));function Tt(c={}){let n=c.fov??30,e=c.aspect??1.6,t=new M.Group;t.name="ThesisSpreads";let s=wt();vt(s,zt),St(s);let r=new M.Box3,i=new M.Sphere,o={};for(let[d,v]of Object.entries(s)){let k=new M.Group;k.add(v.group),v.group.updateMatrixWorld(!0),r.makeEmpty(),v.group.traverse(j=>{if(j.geometry){j.geometry.computeBoundingBox();let ne=j.geometry.boundingBox.clone().applyMatrix4(j.matrixWorld);isFinite(ne.min.x)&&r.union(ne)}}),r.getBoundingSphere(i);let T=le/i.radius,z=0;v.group.traverse(j=>{j.isLineSegments2&&kt(j,T,++z*31+d.length)}),k.scale.setScalar(T),k.position.set(-i.center.x*T,-r.min.y*T+.02,-i.center.z*T),k.updateMatrix(),k.userData.pivot=new M.Vector3(0,(i.center.y-r.min.y)*T+.02,0),k.userData.box=r.clone(),k.visible=!1,t.add(k);let P=k.matrix,O=v.view.target.clone().applyMatrix4(P),L=v.view.pos.clone().applyMatrix4(P),U=i.center.clone().applyMatrix4(P),C=r.clone().applyMatrix4(P),D=L.clone().sub(O),$=D.length();D.normalize();let J=M.MathUtils.degToRad(n)/2,K=Math.atan(Math.tan(J)*e),ce=O.clone().lerp(U,.35),Se=(le+U.distanceTo(ce)*.5)*(v.fit??.82)/Math.sin(Math.min(J,K)),He={pos:ce.clone().addScaledVector(D,Math.max($*.6,Se)),target:ce,center:U,box:C};v.view.fromRhino&&(He.pos=L.clone(),He.target=O.clone());let Me=[],we=[];v.group.traverse(j=>{if(j.isLineSegments2){let ne=j.geometry.attributes.instanceStart.count;j.userData.n=ne,Me.push(j)}else j.isMesh&&!v.figures.some(ne=>ne.mesh===j)&&we.push(j)});for(let j of v.figures)j.s0=j.mesh.scale.x;o[d]={id:d,sk:v,holder:k,view:He,lines:Me,fills:we,scale:T,state:"off",t0:0,k:0}}let l={},a=new M.TextureLoader,f=(()=>{let d=new M.Group;t.add(d);let v=new M.MeshBasicMaterial({transparent:!0,opacity:0,side:M.DoubleSide,depthWrite:!1}),k=new M.Mesh(new M.PlaneGeometry(.706,1),v);d.add(k);let T=(A,fe,ee)=>{let B=new ze({color:A,linewidth:fe,transparent:!0,opacity:0,dashed:ee,dashSize:.5,gapSize:.35,depthWrite:!1});return Be.add(B),B},z=T(1315860,1.4,!1),P=T(1315860,.8,!1),O=T(3126555,1.3,!0),L=T(1315860,.8,!0),U=.353,C=.5,D=[],$=[],J=[[-U,C],[U,C],[U,-C],[-U,-C]],K=(A,fe)=>Math.sin(A*1.7+fe)*.004+Math.sin(A*.31+fe*2)*.006;for(let A=0;A<2;A++){let fe=A?$:D,ee=A?.012:0;for(let B=0;B<4;B++){let[se,pe]=J[B],[xe,be]=J[(B+1)%4],de=24,ue=A?.03:.015;for(let F=0;F<de;F++){let he=F/de*(1+2*ue)-ue,Y=(F+1)/de*(1+2*ue)-ue;fe.push(se+(xe-se)*he+K(F,B+A)+ee,pe+(be-pe)*he+K(F+3,B)-ee,.002,se+(xe-se)*Y+K(F+1,B+A)+ee,pe+(be-pe)*Y+K(F+4,B)-ee,.002)}}}let ce=new oe;ce.setPositions(D);let Re=new oe;Re.setPositions($);let Se=new ve(ce,z),He=new ve(Re,P);d.add(Se,He);let Me=new ve(new oe,O),we=new ve(new oe,L);Me.frustumCulled=we.frustumCulled=Se.frustumCulled=He.frustumCulled=!1,t.add(we);let j=new M.MeshBasicMaterial({color:3126555,transparent:!0,opacity:0,side:M.DoubleSide,depthWrite:!1}),ne=new M.Mesh(new M.BufferGeometry,j);ne.frustumCulled=!1;let _={img:null,t0:-1e9,out:-1,k:0,size:1,center:new M.Vector3,targets:[],extra:[]},Ae=[0,0,0,0].map(()=>new M.Vector3),Rt=new M.Vector3,st=new M.Quaternion,ot=new M.Quaternion;function Ht(A,fe,ee){if(_.img=A.img||null,_.t0=ee,_.out=-1,!_.img)return;l[_.img]||(l[_.img]=a.load(Ce[_.img]),l[_.img].colorSpace=M.SRGBColorSpace),v.map=l[_.img],v.needsUpdate=!0;let B=fe.view,se=new M.Vector3(0,1,0),pe=B.pos.clone().sub(B.target).normalize(),xe=new M.Vector3().crossVectors(se,pe).normalize(),be=new M.Vector3().crossVectors(xe,se).normalize();_.size=le*.46,_.center.copy(B.target).addScaledVector(xe,-le*.64).addScaledVector(se,le*.3).addScaledVector(pe,le*.32),_.center.y=Math.max(_.center.y,_.size*.62);let de=B.center.clone();de.y=Math.min(de.y,B.box.min.y+(B.box.max.y-B.box.min.y)*.35),_.targets=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([he,Y])=>de.clone().addScaledVector(xe,he*le*.5).addScaledVector(be,Y*le*.35)),_.extra=[];let ue=A.pdf*977,F=()=>(ue=ue*16807%2147483647)/2147483647;for(let he=0;he<4;he++){let Y=B.box;_.extra.push([F()-.5,F()-.5,new M.Vector3(M.MathUtils.lerp(Y.min.x,Y.max.x,F()),M.MathUtils.lerp(Y.min.y,Y.min.y+(Y.max.y-Y.min.y)*.5,F()),M.MathUtils.lerp(Y.min.z,Y.max.z,F())),F()*.5])}}function Dt(A){_.out<0&&(_.out=A)}function _t(A,fe){let ee=A-_.t0,B=_.out<0?1:1-_e((A-_.out)/te.out),se=_.img&&B>0;if(d.visible=Me.visible=we.visible=ne.visible=!!se,!se)return;d.position.copy(_.center),d.position.y+=Math.sin(A*.8)*_.size*.03,t.getWorldQuaternion(ot),fe.getWorldQuaternion(st),d.quaternion.copy(ot.invert().multiply(st)),d.rotateY(Math.sin(A*.4)*.08),d.scale.setScalar(_.size),d.updateMatrix();let pe=Oe(ee,te.frame),xe=We(Oe(ee,te.image)),be=We(Oe(ee,te.rays));Se.geometry.instanceCount=Math.ceil(pe*96),He.geometry.instanceCount=Math.ceil(_e(pe*1.4-.25)*96),z.opacity=B,P.opacity=.45*B*(1-xe*.6),v.opacity=xe*B,[[-U,C],[U,C],[U,-C],[-U,-C]].forEach(([W,Ve],je)=>Ae[je].set(W,Ve,0).applyMatrix4(d.matrix));let de=[];for(let W=0;W<4;W++)de.push(...Ae[W].toArray(),...Rt.lerpVectors(Ae[W],_.targets[W],be).toArray());Me.geometry.setPositions(de),Me.computeLineDistances();let ue=[];for(let[W,Ve,je,Ge]of _.extra){let Qe=We(_e((ee-te.rays[0]-Ge)/(te.rays[1]-te.rays[0]))),it=new M.Vector3(W*.706,Ve,0).applyMatrix4(d.matrix);ue.push(...it.toArray(),...it.clone().lerp(je,Qe).toArray())}we.geometry.setPositions(ue),we.computeLineDistances();let F=_.targets,he=[],Y=W=>Ae[W].clone().lerp(F[W],be);for(let W=0;W<4;W++){let Ve=Ae[W],je=Ae[(W+1)%4],Ge=Y((W+1)%4),Qe=Y(W);he.push(...Ve.toArray(),...je.toArray(),...Ge.toArray(),...Ve.toArray(),...Ge.toArray(),...Qe.toArray())}ne.geometry.setAttribute("position",new M.Float32BufferAttribute(he,3)),O.opacity=0,L.opacity=.3*be*B,j.opacity=.035*be*B,O.dashOffset=-A*.8,L.dashOffset=-A*.5}function At(){[z,P,O,L].forEach(A=>{Be.delete(A),A.dispose()}),v.dispose(),j.dispose(),[ce,Re,Me.geometry,we.geometry,ne.geometry,k.geometry].forEach(A=>A.dispose())}return{set:Ht,hide:Dt,update:_t,dispose:At}})();function p(d,v){let k=d.sk;if(d.state==="off")return;let T=1;if(d.state==="out"&&(T=1-_e((v-d.t1)/te.out),T<=0)){d.state="off",d.holder.visible=!1;return}let z=v-d.t0,P=d.lines.length,O=Oe(z,te.lines);d.lines.forEach((D,$)=>{let J=$/Math.max(1,P)*.62,K=We(_e((O-J)/.38));D.geometry.instanceCount=K>=1?1/0:Math.ceil(K*D.userData.n),D.visible=K>0,D.material.opacity=D.material.userData.base*T});let L=We(Oe(z,te.fills));for(let D of d.fills)D.material.opacity=D.material.userData.base*L*T;let U=Oe(z,te.people),C=k.figures.length;k.figures.forEach((D,$)=>{let J=_e((U-$/Math.max(1,C)*.5)/.5);D.mesh.scale.setScalar(D.s0*Math.max(1e-4,Kt(J))),D.mesh.material.opacity=D.mesh.material.userData.base*Math.min(1,J*3)*T,D.mesh.visible=J>0})}let u=-1,w=0,h=new M.Vector3,m=new M.Vector3;function g(d){d=Math.max(0,Math.min(re.length-1,d|0));let v=re[d],k=o[v.scene],T=u>=0&&re[u].scene===v.scene;for(let z of Object.values(o))z!==k&&z.state==="in"&&(z.state="out",z.t1=w);!T||k.state!=="in"?(k.state="in",k.t0=w,k.holder.visible=!0,p(k,w),f.set(v,k,w)):f.set(v,k,w-te.lines[0]),u=d}function E(d,v,k){w=d,k&&ht(k.width,k.height),t.updateMatrixWorld(),v&&v.getWorldPosition(h);for(let T of Object.values(o))if(T.state!=="off"){p(T,d);for(let z of T.sk.ticks)z(d);if(v)for(let z of T.sk.figures){if(z.fixed!==void 0){z.mesh.rotation.y=z.fixed;continue}z.g.getWorldPosition(m);let P=Math.atan2(h.x-m.x,h.z-m.z),O=0;for(let L=z.g.parent;L;L=L.parent)O+=L.rotation.y;z.mesh.rotation.y=P-O}}v&&f.update(d,v)}function S(d){let v=o[re[Math.max(0,Math.min(re.length-1,d|0))].scene],k=v.view;return{pos:k.pos.clone(),target:k.target.clone(),fromRhino:!!v.sk.view.fromRhino}}function b(){f.dispose();for(let d of Object.values(o))for(let v of d.sk.mats)Be.delete(v),v.dispose();t.traverse(d=>{d.geometry&&d.geometry.dispose()});for(let d of Object.values(l))d.dispose();t.removeFromParent()}return{group:t,count:re.length,extent:{radius:le,width:2*le,height:2*le},spreads:re.map(d=>({pdf:d.pdf,img:d.img||null,title:d.title,page:d.page??null})),leftPage:d=>re[Math.max(0,Math.min(re.length-1,d|0))].pdf,view:S,setSpread:g,current:()=>u,update:E,dispose:b}}return It($t);})();

return __TS.createSpreadDeck;
}
window.ThesisSpreads = { createSpreadDeck: function(THREE, opts){
  if (!THREE) throw new Error('ThesisSpreads: pass THREE');
  if (!impl) { impl = load(THREE); bound = THREE; }
  else if (bound !== THREE) throw new Error('ThesisSpreads: already bound to a different THREE');
  return impl(opts || {});
} };
})();
