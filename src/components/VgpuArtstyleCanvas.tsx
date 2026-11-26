import { useEffect, useRef, useState } from 'react';
import { clock, effect, frameLoop, init, surface } from 'vgpu';
import type { FrameLoopHandle, Gpu } from 'vgpu';
import artstyleShader from '../shaders/artstyleField.wgsl';

export interface PaletteTriplet {
  c1: [number, number, number, number];
  c2: [number, number, number, number];
  c3: [number, number, number, number];
  cssFallback: string;
}

interface VgpuArtstyleCanvasProps {
  modeIndex: number;
  palette: PaletteTriplet;
  className?: string;
}

export function VgpuArtstyleCanvas({ modeIndex, palette, className = '' }: VgpuArtstyleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webgpuActive, setWebgpuActive] = useState<boolean | null>(null);
  const stateRef = useRef({
    mode: modeIndex,
    c1: palette.c1,
    c2: palette.c2,
    c3: palette.c3,
    pointer: [0.5, 0.5] as [number, number],
  });

  useEffect(() => {
    stateRef.current.mode = modeIndex;
    stateRef.current.c1 = palette.c1;
    stateRef.current.c2 = palette.c2;
    stateRef.current.c3 = palette.c3;
  }, [modeIndex, palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (typeof navigator === 'undefined' || !('gpu' in navigator)) {
      setWebgpuActive(false);
      return;
    }

    let disposed = false;
    let loop: FrameLoopHandle | undefined;
    let gpu: Gpu | undefined;
    let unsubResize = () => {};

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      stateRef.current.pointer = [
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height,
      ];
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    void (async () => {
      try {
        const ctx = await init();
        if (disposed) {
          ctx.dispose();
          return;
        }
        gpu = ctx;
        const canvasSurface = surface(ctx, canvas, { dpr: [1, 2] });
        const field = effect(ctx, artstyleShader, {
          label: 'bacich-artstyle-field',
          set: {
            params: {
              time: 0,
              mode: stateRef.current.mode,
              pointer: stateRef.current.pointer,
              texel: canvasSurface.texelSize,
              pad0: [0, 0],
              c1: stateRef.current.c1,
              c2: stateRef.current.c2,
              c3: stateRef.current.c3,
            },
          },
        });

        unsubResize = canvasSurface.onResize(() => {
          field.set({ params: { texel: canvasSurface.texelSize } });
        });

        setWebgpuActive(true);
        const gpuClock = clock(ctx);
        loop = frameLoop(
          ctx,
          (frame) => {
            field.set({
              params: {
                time: reducedMotion.matches ? 1.2 : gpuClock.time,
                mode: stateRef.current.mode,
                pointer: stateRef.current.pointer,
                c1: stateRef.current.c1,
                c2: stateRef.current.c2,
                c3: stateRef.current.c3,
              },
            });
            frame.pass(canvasSurface, field);
          },
          { fps: 60 }
        );
      } catch {
        if (!disposed) setWebgpuActive(false);
      }
    })();

    return () => {
      disposed = true;
      window.removeEventListener('pointermove', onPointerMove);
      unsubResize();
      loop?.stop();
      gpu?.dispose();
    };
  }, []);

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: palette.cssFallback }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`block h-full w-full transition-opacity duration-500 ${
          webgpuActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="pointer-events-none absolute right-4 bottom-4 z-10 rounded-full border border-[#121215]/12 bg-white/85 px-3 py-1 font-mono-label text-[10px] tracking-[0.18em] text-[#121215]/75 uppercase shadow-sm backdrop-blur-md">
        {webgpuActive ? 'VGPU WEBGPU LIVE SHADER' : 'STUDIO PIGMENT STAGE'}
      </div>
    </div>
  );
}
