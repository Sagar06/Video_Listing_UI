import React from 'react';
import { formatDuration, formatViews, formatTimeAgo } from '../utils/formatters';

const VideoCard = ({ video }) => {
  if (!video || !video.items) return null;
  
  const { snippet, statistics, contentDetails } = video.items;
  const thumbnail = snippet.thumbnails.maxres?.url || snippet.thumbnails.high?.url;

  return (
    <div className="video-card">
      <div className="thumbnail-container">
        <img src={thumbnail} alt={snippet.title} className="thumbnail" loading="lazy" />
        <div className="duration-overlay">
          {formatDuration(contentDetails.duration)}
        </div>
      </div>
      <div className="video-info">
        <div className="channel-avatar">
          {snippet.channelTitle.charAt(0)}
        </div>
        <div className="video-details">
          <h3 className="video-title line-clamp-2" title={snippet.title}>
            {snippet.title}
          </h3>
          <p className="channel-name" title={snippet.channelTitle}>
            {snippet.channelTitle}
            <svg viewBox="0 0 24 24" width="14" height="14" className="verified-icon"><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z"></path></svg>
          </p>
          <div className="video-stats">
            <span>{formatViews(statistics.viewCount)} views</span>
            <span className="dot">•</span>
            <span>{formatTimeAgo(snippet.publishedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
