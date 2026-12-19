import React, { useEffect, useRef } from 'react';

/**
 * Multi-layered Canvas Harmonic Voice Wave Visualizer
 * Reacts smoothly to live microphone AudioContext amplitude (listening)
 * or generates rhythmic vocal waves when the assistant speaks aloud.
 */
export default function VoiceWaveCanvas({
  mode = 'idle', // 'listening' | 'speaking' | 'idle'
  analyserRef = null,
  height = 68
}) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const smoothAmpRef = useRef(0.18);
  const freqBufRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let phase = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 340;
      const cssH = height;

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssW, cssH);

      // Measure real mic energy if analyserRef is connected
      let targetAmp = 0.08;
      if (mode === 'listening') {
        targetAmp = 0.34;
        const analyser = analyserRef && analyserRef.current;
        if (analyser) {
          if (!freqBufRef.current || freqBufRef.current.length !== analyser.frequencyBinCount) {
            freqBufRef.current = new Uint8Array(analyser.frequencyBinCount);
          }
          analyser.getByteFrequencyData(freqBufRef.current);
          let sum = 0;
          const bins = Math.min(36, freqBufRef.current.length);
          for (let i = 0; i < bins; i++) sum += freqBufRef.current[i];
          const norm = sum / (bins * 255);
          targetAmp = Math.max(0.24, Math.min(1.0, norm * 2.4 + 0.2));
        } else {
          targetAmp = 0.36 + 0.16 * Math.sin(phase * 2.4);
        }
      } else if (mode === 'speaking') {
        targetAmp = 0.42 + 0.22 * Math.sin(phase * 3.1) * Math.cos(phase * 1.4);
      }

      smoothAmpRef.current += (targetAmp - smoothAmpRef.current) * 0.16;
      const amp = smoothAmpRef.current;
      const midY = cssH * 0.54;

      const strands =
        mode === 'speaking'
          ? [
              { color: 'rgba(245, 158, 11, 0.92)', width: 2.2, freq: 0.022, speed: 1.3, scale: 1.0, fill: true },
              { color: 'rgba(56, 189, 248, 0.72)', width: 1.6, freq: 0.031, speed: -0.95, scale: 0.72, fill: false },
              { color: 'rgba(52, 211, 153, 0.52)', width: 1.2, freq: 0.017, speed: 0.7, scale: 0.5, fill: false }
            ]
          : [
              { color: 'rgba(56, 189, 248, 0.95)', width: 2.2, freq: 0.024, speed: 1.35, scale: 1.0, fill: true },
              { color: 'rgba(245, 158, 11, 0.78)', width: 1.6, freq: 0.034, speed: -1.05, scale: 0.74, fill: false },
              { color: 'rgba(52, 211, 153, 0.55)', width: 1.2, freq: 0.018, speed: 0.75, scale: 0.48, fill: false }
            ];

      strands.forEach((s) => {
        ctx.beginPath();
        const maxSwing = (cssH * 0.38) * amp * s.scale;
        for (let x = 0; x <= cssW; x += 3) {
          const normX = x / cssW;
          // Taper cleanly toward edges so the wave floats gracefully inside the container
          const envelope = Math.sin(normX * Math.PI);
          const yOffset =
            Math.sin(x * s.freq + phase * s.speed) *
            Math.cos(x * (s.freq * 0.45) - phase * 0.6) *
            maxSwing *
            envelope;
          const y = midY + yOffset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (s.fill) {
          const grad = ctx.createLinearGradient(0, midY - maxSwing, 0, cssH);
          grad.addColorStop(
            0,
            mode === 'speaking' ? 'rgba(245, 158, 11, 0.22)' : 'rgba(56, 189, 248, 0.22)'
          );
          grad.addColorStop(1, 'rgba(11, 19, 36, 0)');
          ctx.lineTo(cssW, cssH);
          ctx.lineTo(0, cssH);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();

          // Re-stroke top crest cleanly
          ctx.beginPath();
          for (let x = 0; x <= cssW; x += 3) {
            const normX = x / cssW;
            const envelope = Math.sin(normX * Math.PI);
            const yOffset =
              Math.sin(x * s.freq + phase * s.speed) *
              Math.cos(x * (s.freq * 0.45) - phase * 0.6) *
              maxSwing *
              envelope;
            const y = midY + yOffset;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      ctx.restore();
      phase += mode === 'idle' ? 0.045 : 0.095;
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [mode, analyserRef, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: `${height}px`,
        display: 'block'
      }}
      aria-hidden="true"
    />
  );
}
