
import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { getEmbedUrl, getImageUrl } from '../lib/drive';

interface VideoPlayerProps {
  url: string;
  title: string;
  thumbnailSize?: number;
  autoPlay?: boolean;
  loop?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  url,
  title,
  thumbnailSize = 1280,
  autoPlay = false,
  loop = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const isDirectVideo = url?.toLowerCase().endsWith('.mp4');
  const thumbnailUrl = getImageUrl(url, thumbnailSize);
  const embedUrl = getEmbedUrl(url);
  const youtubeIdMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:.*v=|\/v\/|embed\/))([^?&]+)/);
  const youtubeId = youtubeIdMatch ? youtubeIdMatch[1] : null;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  // Use standard video tag for direct .mp4 files
  const renderDirectVideo = (shouldAutoPlay: boolean) => (
    <video 
      src={url} 
      className="w-full h-full object-cover bg-black"
      controls={isPlaying || !isMobile || shouldAutoPlay}
      autoPlay={shouldAutoPlay}
      muted={!isPlaying}
      loop={loop || shouldAutoPlay}
      playsInline
    />
  );

  const renderEmbedVideo = (shouldAutoPlay: boolean) => {
    const isYouTube = embedUrl.includes('youtube.com') || embedUrl.includes('youtu.be');
    let finalUrl = embedUrl;

    if (isYouTube) {
      const params = new URLSearchParams();
      params.set('rel', '0');
      params.set('modestbranding', '1');
      params.set('playsinline', '1');
      if (shouldAutoPlay) {
        params.set('autoplay', '1');
        params.set('mute', '1');
      }
      if (loop && youtubeId) {
        params.set('loop', '1');
        params.set('playlist', youtubeId);
      }
      finalUrl = `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}${params.toString()}`;
    } else if (shouldAutoPlay) {
      finalUrl = `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`;
    }

    return (
      <div className="absolute inset-0 w-full h-full bg-black overflow-hidden flex items-center justify-center">
        <iframe 
          src={finalUrl}
          className="w-full h-full border-0 absolute inset-0 bg-black z-10"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
        <div className="text-white/20 text-[10px] items-center gap-2 flex">
          loading video...
        </div>
      </div>
    );
  };

  // Desktop or opt-in autoplay showcase: render directly without tap-to-play overlay
  if (!isMobile || autoPlay) {
    return (
      <div className="w-full h-full bg-black relative">
        {isDirectVideo ? renderDirectVideo(true) : renderEmbedVideo(autoPlay)}
      </div>
    );
  }

  // Mobile: Consistent Tap-to-Play pattern
  return (
    <div className="w-full h-full relative bg-black overflow-hidden group">
      {isPlaying ? (
        <div className="absolute inset-0 w-full h-full bg-black z-20">
          {isDirectVideo ? renderDirectVideo(true) : renderEmbedVideo(true)}
        </div>
      ) : (
        <div 
          className="absolute inset-0 w-full h-full cursor-pointer"
          onClick={handlePlay}
        >
          <img 
            src={thumbnailUrl} 
            alt={title} 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl transition-transform active:scale-90">
              <Play size={28} className="text-white fill-white ml-1" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
