import React from 'react';

const ShortenDialog = ({
  t,
  shortenForm,
  setShortenForm,
  handleShortenLink,
  shorteningLink,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('productUrl')}
        </label>
        <input
          type="url"
          value={shortenForm.longUrl}
          onChange={(e) => setShortenForm({...shortenForm, longUrl: e.target.value})}
          placeholder={t('productUrl')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('source')}
        </label>
        <input
          type="text"
          value={shortenForm.source}
          onChange={(e) => setShortenForm({...shortenForm, source: e.target.value})}
          placeholder={t('source')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('campaign')}
        </label>
        <input
          type="text"
          value={shortenForm.campaign}
          onChange={(e) => setShortenForm({...shortenForm, campaign: e.target.value})}
          placeholder={t('campaign')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <button
        onClick={handleShortenLink}
        disabled={shorteningLink}
        className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors duration-300 disabled:opacity-50"
      >
        {shorteningLink ? t('shortening') : t('shortenLink')}
      </button>
    </div>

    <div className="flex space-x-3 mt-6">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
      >
        {t('close')}
      </button>
    </div>
  </>
);

export default ShortenDialog;
