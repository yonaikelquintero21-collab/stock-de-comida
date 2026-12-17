import React, { useEffect, useRef } from 'react';

interface CircuitVideoBackgroundProps {
  src: string;
  sectionRef: React.RefObject<HTMLElement | null>;
  canvasWrapperClassName?: string;
  canvasClassName?: string;
  maskStyle?: React.CSSProperties;
  overlayStyle?: React.CSSProperties;
}

/**
 * Renders a continuous looping video onto a <canvas> from an offscreen <video>
 * so browser/extension video-skip overlay buttons never appear.
 */
export const CircuitVideoBackground: React.FC<CircuitVideoBackgroundProps> = ({
  src,
  sectionRef,
  canvasWrapperClassName = 'absolute inset-0',
  canvasClassName = 'w-full h-full object-cover object-center brightness-[0.55] contrast-115 saturate-90 select-none',
  maskStyle,
  overlayStyle,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;

    const renderFrame = () => {
      if (isVisible && video.readyState >= 2) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth || 1280;
          canvas.height = video.videoHeight || 720;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          video.play().catch(() => {});
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    video.play().catch(() => {});
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [sectionRef]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          void e.currentTarget.play();
        }}
        className="sr-only w-0 h-0 opacity-0 pointer-events-none"
      />

      <div
        className="absolute inset-0 pointer-events-none overflow-hidden bg-[#080808]"
        aria-hidden="true"
      >
        <div className={canvasWrapperClassName} style={maskStyle}>
          <canvas ref={canvasRef} className={canvasClassName} />
        </div>

        {overlayStyle && <div className="absolute inset-0" style={overlayStyle} />}
      </div>
    </>
  );
};
