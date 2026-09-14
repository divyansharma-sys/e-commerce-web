import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, RotateCcw } from 'lucide-react';

export const ProductVideo = ({
  videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  posterImage = '',
  title = 'Product Cinematic Experience'
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * (videoRef.current.duration || 1);
  };

  const handleRestart = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="product-video-card">
      <div className="video-player-box" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={videoUrl}
          poster={posterImage}
          muted={isMuted}
          playsInline
          loop
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
          className="product-video-element"
        />

        {/* Center Play Button Overlay when paused */}
        {!isPlaying && (
          <div className="video-play-overlay">
            <div className="play-circle">
              <Play size={28} fill="#fff" color="#fff" />
            </div>
            <span className="play-label">Play 360° Sound Showcase</span>
          </div>
        )}

        {/* Video Controls Bar */}
        <div className="video-controls-bar" onClick={(e) => e.stopPropagation()}>
          <button onClick={togglePlay} className="vid-btn" title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button onClick={handleRestart} className="vid-btn" title="Restart Video">
            <RotateCcw size={16} />
          </button>

          {/* Scrubber Bar */}
          <div className="video-scrubber-track" onClick={handleSeek}>
            <div className="video-scrubber-progress" style={{ width: `${progress}%` }}></div>
          </div>

          <button onClick={toggleMute} className="vid-btn" title={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          <button onClick={toggleFullscreen} className="vid-btn" title="Fullscreen">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .product-video-card {
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: #0d0f17;
          border: 1px solid var(--border-subtle);
        }
        .video-player-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: 480px;
          cursor: pointer;
          background: #000;
          overflow: hidden;
        }
        .product-video-element {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .video-play-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: background 0.2s;
        }
        .video-play-overlay:hover {
          background: rgba(0, 0, 0, 0.25);
        }
        .play-circle {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: var(--accent-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 24px var(--accent-glow-strong);
          padding-left: 4px;
          transition: transform 0.2s;
        }
        .video-player-box:hover .play-circle {
          transform: scale(1.1);
        }
        .play-label {
          color: #fff;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.04em;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
        }
        .video-controls-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 10px 16px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, transparent 100%);
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 10;
        }
        .vid-btn {
          background: none;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          transition: color 0.2s;
        }
        .vid-btn:hover {
          color: var(--accent-primary);
        }
        .video-scrubber-track {
          flex: 1;
          height: 5px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          cursor: pointer;
          position: relative;
        }
        .video-scrubber-progress {
          height: 100%;
          background: var(--accent-primary);
          border-radius: 3px;
          position: relative;
        }
        .video-scrubber-progress::after {
          content: '';
          position: absolute;
          right: -4px;
          top: -3px;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 6px var(--accent-primary);
        }
      `}</style>
    </div>
  );
};
