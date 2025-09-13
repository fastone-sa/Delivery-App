import React from 'react';

const CaptionDialog = ({
  t,
  captionForm,
  setCaptionForm,
  handleGenerateCaption,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('productName')}
        </label>
        <input
          type="text"
          value={captionForm.productName}
          onChange={(e) => setCaptionForm({...captionForm, productName: e.target.value})}
          placeholder={t('productName')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('language')}
        </label>
        <select
          value={captionForm.locale}
          onChange={(e) => setCaptionForm({...captionForm, locale: e.target.value})}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          <option value="ar">{t('arabic')}</option>
          <option value="en">{t('english')}</option>
        </select>
      </div>
      <button
        onClick={handleGenerateCaption}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors duration-300"
      >
        {t('generate')}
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

export default CaptionDialog;
