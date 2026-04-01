import { useEffect, useRef } from "react";
import { useMotionValueEvent } from "motion/react";

interface SceneProps {
  progress?: any;
}

export default function Scene({ progress }: SceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const requestRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);

  // Update the video's currentTime smoothly in an animation loop
  const updateVideo = () => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      // Simple lerp for even smoother scrubbing if needed, 
      // but for now just setting it directly in the frame is better for performance
      videoRef.current.currentTime = targetTimeRef.current;
    }
    requestRef.current = requestAnimationFrame(updateVideo);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateVideo);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useMotionValueEvent(progress, "change", (latest: number) => {
    if (videoRef.current && videoRef.current.duration) {
      // Map the first 60% of page scroll (up to Experience section) to the full duration of the video
      const videoProgress = Math.min(latest / 0.6, 1);
      targetTimeRef.current = videoProgress * videoRef.current.duration;
    }
  });

  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-[#0a0a0a]">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover opacity-80 brightness-90"
      >
        <source 
          src="https://native-green-pnfvlfseyj.edgeone.app/stone%20video%20final.mp4" 
          type="video/mp4" 
        />
        Your browser does not support the video tag.
      </video>
      
      {/* Dynamic Overlays */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
    </div>
  );
}
