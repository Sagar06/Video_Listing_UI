import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoGrid from './components/VideoGrid';

const API_URL = 'https://api.freeapi.app/api/v1/public/youtube/videos';

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        const json = await response.json();
        
        if (json.success) {
          // The API structure is data.data
          setVideos(json.data.data);
        } else {
          throw new Error(json.message || 'Failed to fetch videos');
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching videos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="app-container">
      <Header />
      <div className="main-layout">
        <Sidebar />
        <main className="content-area">
          {error ? (
            <div className="error-message">
              <h2>Oops! Something went wrong</h2>
              <p>{error}</p>
            </div>
          ) : (
            <VideoGrid videos={videos} loading={loading} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
