import React from 'react'
import { BackSide } from 'three'

export default function Atmosphere() {
  return (
    <mesh scale={[1.2, 1.2, 1.2]}> {/* 比太阳稍微大一点 */}
      <sphereGeometry args={[1.5, 32, 32]} />
      <shaderMaterial
        side={BackSide} // 渲染球体内表面，创造光晕感
        blending={2} // AdditiveBlending: 颜色叠加，产生发光效果
        transparent={true}
        uniforms={{
            uColor: { value: new THREE.Color('#ff4400') }
        }}
        vertexShader={`
            varying vec3 vNormal;
            void main() {
                vNormal = normalize(normalMatrix * normal);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `}
        fragmentShader={`
            varying vec3 vNormal;
            uniform vec3 uColor;
            void main() {
                // 计算视线与法线的夹角，边缘越强
                float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 4.0);
                gl_FragColor = vec4(uColor, 1.0) * intensity * 2.0;
            }
        `}
      />
    </mesh>
  )
}