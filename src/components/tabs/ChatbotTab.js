import React from 'react';
import ChatbotRuleCard from '../ChatbotRuleCard';

const ChatbotTab = ({ chatbotError, rules, t, setShowChatbotDialog }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{t('chatbot')} {t('autoReply')}</h2>
        <button
          onClick={() => setShowChatbotDialog(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
        >
          {t('setupChatbot')}
        </button>
      </div>

      {chatbotError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg dark:bg-red-900/30 dark:text-red-300">
          {chatbotError}
        </div>
      )}

      {rules.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🤖</div>
          <p className="text-gray-500 dark:text-gray-400">
            {t('noData')}
          </p>
          <button
            onClick={() => setShowChatbotDialog(true)}
            className="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            {t('setupChatbot')}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {rules.map((rule) => (
            <ChatbotRuleCard key={rule.id} rule={rule} t={t} />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default ChatbotTab;
