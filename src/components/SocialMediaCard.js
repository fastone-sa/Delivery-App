import React from 'react';
import { Constants } from '../constants';
import { Utils } from '../utils';

// Component: SocialMediaCard with enhanced design
const SocialMediaCard = ({ platform, data, onCopy, copiedLink, t }) => {
  const platformData = Constants.PLATFORMS.find(p => p.id === platform);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center mb-4">
        <div className="text-3xl mr-3">
          {platform === 'youtube' && '▶️'}
          {platform === 'instagram' && '📸'}
          {platform === 'tiktok' && '🎵'}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">
            {platform === 'youtube' && 'YouTube'}
            {platform === 'instagram' && 'Instagram'}
            {platform === 'tiktok' && 'TikTok'}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {data.username}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('followers')}</p>
          <p className="text-lg font-bold text-gray-800 dark:text-white">
            {Utils.formatNumber(data.followers)}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('engagementRate')}</p>
          <p className="text-lg font-bold text-gray-800 dark:text-white">
            {data.engagementRate}%
          </p>
        </div>
        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {platform === 'youtube' || platform === 'tiktok' ? t('lastVideoViews') : t('lastPostLikes')}
          </p>
          <p className="text-lg font-bold text-gray-800 dark:text-white">
            {Utils.formatNumber(platform === 'youtube' || platform === 'tiktok' ? data.lastVideoViews : data.lastPostLikes)}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('totalVideos')}</p>
          <p className="text-lg font-bold text-gray-800 dark:text-white">
            {Utils.formatNumber(data.totalVideos || data.totalPosts || 0)}
          </p>
        </div>
      </div>

      <div className="flex space-x-3">
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium text-center transition-colors duration-300"
        >
          {t('viewProfile')}
        </a>
        <button
          onClick={() => onCopy(data.url, platform)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors duration-300"
        >
          {copiedLink === platform ? t('copied') : t('copyLink')}
        </button>
      </div>
    </div>
  );
};

export default SocialMediaCard;
