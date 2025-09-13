import React from 'react';

// Component: AffiliateLinkCard with enhanced design
const AffiliateLinkCard = ({ link, onCopy, copiedLink, t }) => (
  <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-bold text-gray-800 dark:text-white mb-2">{link.title}</h3>
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-700 text-sm hover:underline mb-3 block break-all"
        >
          {link.url.length > 50 ? link.url.substring(0, 50) + '...' : link.url}
        </a>
      </div>
      <button
        onClick={() => onCopy(link.url, link.id)}
        className="p-2 text-gray-500 hover:text-blue-500 transition-colors duration-300"
        title={t('copyLink')}
      >
        {copiedLink === link.id ? (
          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )}
      </button>
    </div>
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600 dark:text-gray-400">{t('commissionRate')}: {link.commission}%</span>
        <span className="text-sm text-gray-600 dark:text-gray-400">Clicks: {link.clicks}</span>
        <span className="text-sm text-green-600 dark:text-green-400">Conversions: {link.conversions}</span>
      </div>
      <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium">
        {link.platform}
      </span>
    </div>
  </div>
);

export default AffiliateLinkCard;
