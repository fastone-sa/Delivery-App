import React from 'react';

const PublishTab = ({ t, setShowCaptionDialog, setShowShortenDialog, setShowAutoDMDialog }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('autoPublish')}</h2>
      <div className="space-y-4">
        <button
          onClick={() => setShowCaptionDialog(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
        >
          {t('generateAICaption')}
        </button>
        <button
          onClick={() => setShowShortenDialog(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300 ml-2"
        >
          {t('shortenLink')}
        </button>
        <button
          onClick={() => setShowAutoDMDialog(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300 ml-2"
        >
          {t('autoDMSetup')}
        </button>
        <button
          onClick={() => {/* Implement workflow functionality */}}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300 ml-2"
        >
          {t('createWorkflow')}
        </button>
      </div>
    </div>
  </div>
);

export default PublishTab;
