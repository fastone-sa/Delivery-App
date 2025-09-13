import React from 'react';
import VideoCard from '../VideoCard';

const VideosTab = ({ videoError, videos, handlePublishVideo, uploadToFirebase, t, setActiveTab }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('videos')}</h2>
      {videoError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg dark:bg-red-900/30 dark:text-red-300">
          {videoError}
        </div>
      )}
      {videos.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-gray-500 dark:text-gray-400">
            {t('noData')}
          </p>
          <button
            onClick={() => setActiveTab('kling')}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            {t('generateWithAI')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPublish={handlePublishVideo}
              onUpload={uploadToFirebase}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default VideosTab;
