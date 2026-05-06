import React from 'react';
import VideoCard from './VideoCard';

const VideoGrid = ({ videos, loading }) => {
  if (loading) {
    return (
      <div className="video-grid">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-thumbnail"></div>
            <div className="skeleton-info">
              <div className="skeleton-avatar"></div>
              <div className="skeleton-details">
                <div className="skeleton-line title"></div>
                <div className="skeleton-line meta"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="video-grid">
      {videos.map((video, index) => (
        <VideoCard key={video.items.id || index} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
