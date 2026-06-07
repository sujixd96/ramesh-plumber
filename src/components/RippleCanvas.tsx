import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0, 1);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform float u_waveSpeed;
uniform float u_ringCount;
uniform vec2 u_mouse;

#define PI 3.14159265359

float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i.x + i.y * 57.0), hash(i.x + 1.0 + i.y * 57.0), u.x),
    mix(hash(i.x + (i.y + 1.0) * 57.0), hash(i.x + 1.0 + (i.y + 1.0) * 57.0), u.x),
    u.y
  );
}

float wavePattern(vec2 pos, float time, float speed) {
  float n1 = noise(pos * 2.0 + time * speed * 0.5);
  float n2 = noise(pos * 3.0 - time * speed * 0.3) * 0.5;
  float n3 = noise(pos * 1.5 + time * speed * 0.2) * 0.25;
  return n1 + n2 + n3;
}

float mouseRing(vec2 pos, float time, float radius, float thickness) {
  float d = length(pos);
  float ring = smoothstep(radius + thickness, radius, d) - smoothstep(radius, radius - thickness, d);
  float fade = 1.0 - smoothstep(0.0, radius * 2.0, radius);
  return ring * fade;
}

float allRings(vec2 pos, float time, float speed, float ringCount) {
  float rings = 0.0;
  for (float i = 0.0; i < 3.0; i += 1.0) {
    float r = (i + 0.5) / 3.0;
    float radius = r * 0.4 + 0.1;
    float expansion = mod(time * speed * 0.3 + r, 1.0);
    float currentRadius = radius * expansion;
    float thickness = 0.02 * (1.0 - expansion * 0.5);
    rings += mouseRing(pos, time, currentRadius, thickness) * (1.0 - expansion);
  }
  return rings;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 pos = (uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);
  float t = u_time * u_waveSpeed;

  float baseWave = wavePattern(pos, t, 0.5);

  float rings = 0.0;
  if (u_mouse.x > 0.0) {
    vec2 mPos = (u_mouse / u_res - 0.5) * vec2(u_res.x / u_res.y, 1.0);
    
    // LOOP INDEX COMPILER BUG FIX: Constant literal use kiya hai array indices limit par
    for (int i = 0; i < 5; i++) {
      float f_i = float(i);
      if (f_i >= u_ringCount) break; // Condition check safe breaking ke liye
      
      float delay = f_i * 0.5;
      float ringTime = max(0.0, t - delay);
      float radius = ringTime * 0.15;
      float fade = 1.0 - smoothstep(0.0, 1.5, ringTime);
      float d = length(pos - mPos);
      float thickness = 0.015 * (1.0 + ringTime * 0.2);
      float ring = smoothstep(radius + thickness, radius, d) - smoothstep(radius, radius - thickness, d);
      rings += ring * fade;
    }
  }

  float ambientRings = allRings(pos, t, u_waveSpeed, u_ringCount);
  float finalPattern = baseWave * 0.3 + rings * 0.7 + ambientRings * 0.1;

  // THEME COLOR TWEAKS: Dark colors ko luxurious subtle light cream aesthetics me badla hai
  vec3 color1 = vec3(239.0/255.0, 235.0/255.0, 227.0/255.0); // #EFEBE3 Cream base
  vec3 color2 = vec3(229.0/255.0, 224.0/255.0, 214.0/255.0); // Soft shadow gradient base
  vec3 color3 = vec3(28.0/255.0, 43.0/255.0, 33.0/255.0);    // Deep Forest Gray/Green ripple lines

  vec3 gradient = mix(color1, color2, uv.y);
  vec3 finalColor = mix(gradient, color3, finalPattern * 0.04); // Multiplier lower kiya taaki waves subtle rahein

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

interface RippleCanvasProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function RippleCanvas({ className = "", style = {} }: RippleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const dpr = Math.min(window.devicePixelRatio, 2);

    function resize() {
      if (!canvas || !gl) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();

    // Compile shaders
    function compileShader(src: string, type: number) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error(gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(VERTEX_SHADER, gl.VERTEX_SHADER);
    const fs = compileShader(FRAGMENT_SHADER, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Fullscreen triangle
    const vertices = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPosLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uWaveSpeed = gl.getUniformLocation(program, "u_waveSpeed");
    const uRingCount = gl.getUniformLocation(program, "u_ringCount");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    gl.uniform1f(uWaveSpeed, 0.5);
    gl.uniform1f(uRingCount, 5.0);

    function render() {
      if (!gl || !canvas) return;
      const time = performance.now() * 0.001;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uRes, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      gl.uniform2f(uMouse, mx * dpr, (canvas.clientHeight - my) * dpr);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafRef.current = requestAnimationFrame(render);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    }

    function onMouseLeave() {
      mouseRef.current.x = -1;
      mouseRef.current.y = -1;
    }

    function onTouchMove(e: TouchEvent) {
      const rect = canvas!.getBoundingClientRect();
      const touch = e.touches[0];
      mouseRef.current.x = touch.clientX - rect.left;
      mouseRef.current.y = touch.clientY - rect.top;
    }

    function onTouchEnd() {
      mouseRef.current.x = -1;
      mouseRef.current.y = -1;
    }

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", resize);

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", ...style }}
    />
  );
}