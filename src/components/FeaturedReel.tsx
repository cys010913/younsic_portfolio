
import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import { useLanguage } from './LanguageContext';

export const FeaturedReel: React.FC = () => {
  const videoUrl = "https://youtu.be/QMLSycRSha0";
  const { t } = useLanguage();

  return (
    <section id="featured-reel" className="relative w-full p-0 m-0 bg-black overflow-hidden">
      <div className="relative w-full aspect-video bg-black">
        <VideoPlayer url={videoUrl} title={t.featuredReel.title} thumbnailSize={1920} autoPlay loop />
      </div>
    </section>
  );
};

