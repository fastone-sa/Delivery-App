import React from 'react';

const AutoDMDialog = ({
  t,
  autoDMForm,
  setAutoDMForm,
  handleSetupAutoDM,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('whenCommentContains')}
        </label>
        <input
          type="text"
          value={autoDMForm.triggerKeyword}
          onChange={(e) => setAutoDMForm({...autoDMForm, triggerKeyword: e.target.value})}
          placeholder="رابط, link, discount, خصم"
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('messageTemplate')}
        </label>
        <textarea
          value={autoDMForm.messageTemplate}
          onChange={(e) => setAutoDMForm({...autoDMForm, messageTemplate: e.target.value})}
          placeholder={autoDMForm.locale === 'ar' ? t('thanksGiftAr') + ' {affiliateLink}' : t('thanksGift') + ' {affiliateLink}'}
          rows="3"
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('language')}
        </label>
        <select
          value={autoDMForm.locale}
          onChange={(e) => setAutoDMForm({...autoDMForm, locale: e.target.value})}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          <option value="ar">{t('arabic')}</option>
          <option value="en">{t('english')}</option>
        </select>
      </div>
      <button
        onClick={handleSetupAutoDM}
        className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors duration-300"
      >
        {t('save')}
      </button>
    </div>

    <div className="flex space-x-3 mt-6">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
      >
        {t('cancel')}
      </button>
    </div>
  </>
);

export default AutoDMDialog;
