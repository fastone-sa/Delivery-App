import React from 'react';
import { Utils } from '../utils';

// Component: VideoCard with enhanced features
const VideoCard = ({ video, onPublish, onUpload, t }) => (
  <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
    <div className="relative">
      <img
        src={video.url}
        alt={video.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-lg text-xs">
        {video.model?.toUpperCase() || 'KLING AI'}
      </div>
    </div>
    <h3 className="font-bold text-gray-800 dark:text-white mb-2">{video.title}</h3>
    <div className="flex items-center justify-between text-sm text-gray-600 mb-3 dark:text-gray-400">
      <span>{t(video.platform)}</span>
      <span>{Utils.formatDate(video.createdAt)}</span>
    </div>
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center space-x-4">
        <span className="text-sm">{video.views} {t('views')}</span>
        <span className="text-sm font-medium text-green-600">
          {Utils.formatCurrency(video.earnings)}
        </span>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        video.status === 'published'
          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
          : video.status === 'scheduled'
            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
      }`}>
        {t(video.status)}
      </span>
    </div>
    {video.status === 'draft' && (
      <div className="space-y-2">
        {!video.firebaseUrl && (
          <button
            onClick={() => onUpload(video.id)}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg font-medium transition-colors duration-300"
          >
            {t('uploadToStorage')}
          </button>
        )}
        {video.firebaseUrl && (
          <button
            onClick={() => onPublish(video)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition-colors duration-300"
          >
            {t('publish')}
          </button>
        )}
      </div>
    )}
    {video.status === 'published' && video.platformLinks && (
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">{t('viewOnPlatform')}:</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(video.platformLinks).map(platform => (
            <a
              key={platform}
              href={video.platformLinks[platform]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </a>
          ))}
        </div>
      </div>
    )}
    {video.status === 'scheduled' && (
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
          {t('scheduleTime')}: {video.scheduleTime}
        </p>
      </div>
    )}
  </div>
);

export default VideoCard;
