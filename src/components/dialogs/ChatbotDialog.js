import React from 'react';

const ChatbotDialog = ({
  t,
  chatbotForm,
  setChatbotForm,
  handleSetupChatbot,
  chatbotLoading,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('ruleName')}
        </label>
        <input
          type="text"
          value={chatbotForm.ruleName}
          onChange={(e) => setChatbotForm({...chatbotForm, ruleName: e.target.value})}
          placeholder={t('ruleName')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('triggerKeyword')}
        </label>
        <input
          type="text"
          value={chatbotForm.triggerKeyword}
          onChange={(e) => setChatbotForm({...chatbotForm, triggerKeyword: e.target.value})}
          placeholder={t('triggerKeyword')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('response')}
        </label>
        <textarea
          value={chatbotForm.response}
          onChange={(e) => setChatbotForm({...chatbotForm, response: e.target.value})}
          placeholder={t('response')}
          rows="3"
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <div>
        <label className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
          <input
            type="checkbox"
            checked={chatbotForm.active}
            onChange={(e) => setChatbotForm({...chatbotForm, active: e.target.checked})}
            className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm">{t('active')}</span>
        </label>
      </div>
      <button
        onClick={handleSetupChatbot}
        disabled={chatbotLoading}
        className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-medium transition-colors duration-300 disabled:opacity-50"
      >
        {chatbotLoading ? t('saving') : t('save')}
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

export default ChatbotDialog;
