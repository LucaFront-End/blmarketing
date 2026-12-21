import * as T from 'three'

// The open tube is a 3D envelope for a hot core, amber edge and soft halo.
// Both jets share the same geometry and GPU program. Their light follows
// the actual nozzle axes even while the astronaut rolls away from camera.
const vertexShader = `
  uniform float power, clockTime, phase;
  varying vec3 plume;
  void main() {
    float d = 0.5 - position.y;
    float t = clockTime + phase;
    float wave = sin(18.0*t - 12.0*d) + 0.43*sin(27.0*t - 19.0*d);
    float lengthY = (0.32 + 3.83*power) * (1.0 + 0.048*sin(23.0*t) + 0.035*sin(9.0*t));
    float width = (0.23 + 0.35*smoothstep(0.0, 0.22, d)) * (1.0 - pow(d, 1.65));
    width *= (0.53 + 0.47*power) * (1.0 + 0.064*wave);
    vec3 jet = vec3(position.x * width, -lengthY * d, position.z * width);
    jet.x += d*d*power*(0.09*wave + 0.09*sin(6.0*t - 4.0*d));
    jet.z += d*d*power*0.1*cos(11.0*t - 7.0*d);
    vec2 axis = normalize(modelViewMatrix[1].xy);
    float across = dot((normalMatrix * normal).xy, vec2(axis.y, -axis.x));
    plume = vec3(across, d, wave);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(jet, 1.0);
  }
`
const fragmentShader = `
  uniform float power;
  varying vec3 plume;
  void main() {
    float r = abs(plume.x);
    float d = plume.y;
    float heat = r + 0.48*d*d - 0.033*plume.z;
    vec3 amber = mix(vec3(1.0,0.54,0.034), vec3(1.0,0.154,0.008), smoothstep(0.23,0.51,heat));
    vec3 color = mix(vec3(1.0,0.97,0.69), amber, smoothstep(0.16,0.32,heat));
    float body = 1.0 - smoothstep(0.34,0.50,r);
    float halo = 0.49 * (1.0 - smoothstep(0.27,1.0,r));
    float alpha = max(body,halo) * (1.0 - smoothstep(0.72,1.0,d)) * smoothstep(0.0,0.14,power);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`

export function createThrusters() {
  const root = new T.Group()
  const tube = new T.CylinderGeometry(1, 1, 1, 20, 30, true)
  const power = { value: 0 }
  const clockTime = { value: 0 }
  for (const side of [-1, 1]) {
    const flame = new T.Mesh(tube, new T.ShaderMaterial({
      uniforms: { power, clockTime, phase: { value: side * 0.18 } },
      vertexShader,
      fragmentShader,
      toneMapped: false,
      transparent: true,
      depthWrite: false,
    }))
    // chest() bakes the backpack into the torso. These are the two teal
    // outlets in that same space, just inside the lower face of each cap.
    flame.position.set(side * 0.49, -1.036, -0.81)
    flame.rotation.z = side * 0.105
    // The shader extends the exhaust beyond the undeformed unit cylinder.
    flame.frustumCulled = false
    root.add(flame)
  }
  return {
    root,
    ignite(time, thrust) {
      clockTime.value = time
      power.value = thrust
    },
  }
}
