import React from 'react';
import { Constants } from '../../constants';

const SettingsTab = ({ t, setTheme, theme, setLanguage, language, copyToClipboard, copiedLink }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('settings')}</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">{t('theme')}</h3>
          <div className="flex space-x-4">
            <button
              onClick={() => setTheme('light')}
              className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${
                theme === 'light'
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600'
              }`}
            >
              {t('light')}
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600'
              }`}
            >
              {t('dark')}
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">{t('language')}</h3>
          <div className="flex space-x-4">
            <button
              onClick={() => setLanguage('en')}
              className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${
                language === 'en'
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600'
              }`}
            >
              {t('english')}
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-4 py-2 rounded-lg border transition-colors duration-300 ${
                language === 'ar'
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600'
              }`}
            >
              {t('arabic')}
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">{t('connectedAccounts')}</h3>
          <div className="space-y-4">
            {Constants.PLATFORMS.map((platform) => (
              <div
                key={platform.id}
                className="p-4 rounded-lg flex justify-between items-center bg-gray-50 dark:bg-gray-700"
              >
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{platform.icon}</span>
                  <div>
                    <h4 className="font-medium text-gray-800 dark:text-white">{platform.name}</h4>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      platform.id === 'youtube' || platform.id === 'instagram' || platform.id === 'tiktok'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {platform.id === 'youtube' || platform.id === 'instagram' || platform.id === 'tiktok' ? t('connected') : t('notConnected')}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-300"
                  >
                    {t('visitProfile')}
                  </a>
                  <button
                    onClick={() => copyToClipboard(platform.url, platform.id)}
                    className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg transition-colors duration-300"
                  >
                    {copiedLink === platform.id ? t('copied') : t('copyLink')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">{t('aiAssistant')}</h3>
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {t('aiPowered')} {t('intelligent')} {t('optimizeContent')} {t('boostEngagement')} {t('increaseConversions')} {t('maximizeRevenue')}
            </p>
            <button
              onClick={() => {/* Implement AI assistant functionality */}}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
            >
              {t('askAI')}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SettingsTab;
