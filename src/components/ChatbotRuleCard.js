import React from 'react';

// Component: ChatbotRuleCard with enhanced UI
const ChatbotRuleCard = ({ rule, t }) => (
  <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
    <h3 className="font-bold text-gray-800 dark:text-white mb-2">{rule.name}</h3>
    <div className="mb-3">
      <p className="text-sm text-gray-600 dark:text-gray-400"><strong>{t('triggerKeyword')}:</strong> {rule.trigger}</p>
      <p className="text-sm text-gray-600 dark:text-gray-400"><strong>{t('response')}:</strong> {rule.action}</p>
    </div>
    <div className="flex items-center justify-between">
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        rule.active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
      }`}>
        {rule.active ? t('active') : t('inactive')}
      </span>
      <div className="flex space-x-2">
        <button className="text-blue-500 hover:text-blue-700 text-sm">{t('edit')}</button>
        <button className="text-red-500 hover:text-red-700 text-sm">{t('delete')}</button>
      </div>
    </div>
  </div>
);

export default ChatbotRuleCard;
