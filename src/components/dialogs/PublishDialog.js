import React from 'react';
import { Constants } from '../../constants';

const PublishDialog = ({
  t,
  publishForm,
  setPublishForm,
  togglePlatformSelection,
  handleConfirmPublish,
  publishing,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('caption')} ({t('arabic')})
        </label>
        <textarea
          value={publishForm.captionAr}
          onChange={(e) => setPublishForm({...publishForm, captionAr: e.target.value})}
          placeholder={t('caption')}
          rows="3"
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('caption')} ({t('english')})
        </label>
        <textarea
          value={publishForm.captionEn}
          onChange={(e) => setPublishForm({...publishForm, captionEn: e.target.value})}
          placeholder={t('caption')}
          rows="3"
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('hashtags')}
        </label>
        <input
          type="text"
          value={publishForm.hashtags.join(' ')}
          onChange={(e) => setPublishForm({...publishForm, hashtags: e.target.value.split(' ').filter(h => h.trim())})}
          placeholder={t('hashtags')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('affiliateLink')}
        </label>
        <input
          type="url"
          value={publishForm.affiliateLink}
          onChange={(e) => setPublishForm({...publishForm, affiliateLink: e.target.value})}
          placeholder={t('affiliateLink')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('selectPlatforms')}
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Constants.PLATFORMS.map((platform) => (
            <label key={platform.id} className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={publishForm.platforms.includes(platform.id)}
                onChange={() => togglePlatformSelection(platform.id)}
                className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="flex items-center">
                <span className="text-xl mr-2">{platform.icon}</span>
                {platform.name}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={publishForm.schedule}
          onChange={(e) => setPublishForm({...publishForm, schedule: e.target.checked})}
          className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
        />
        <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">{t('schedulePublish')}</label>
      </div>
      {publishForm.schedule && (
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {t('scheduleTime')}
          </label>
          <input
            type="datetime-local"
            value={publishForm.scheduleTime}
            onChange={(e) => setPublishForm({...publishForm, scheduleTime: e.target.value})}
            className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
      )}
    </div>

    <div className="flex space-x-3 mt-6">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
      >
        {t('cancel')}
      </button>
      <button
        onClick={handleConfirmPublish}
        disabled={publishForm.platforms.length === 0 || publishing}
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-300 disabled:opacity-50"
      >
        {publishing ? t('publishing') : t('publish')}
      </button>
    </div>
  </>
);

export default PublishDialog;
