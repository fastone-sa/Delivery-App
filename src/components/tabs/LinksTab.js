import React from 'react';
import AffiliateLinkCard from '../AffiliateLinkCard';

const LinksTab = ({ affiliateError, links, copyToClipboard, copiedLink, t, setShowAffiliateDialog }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{t('affiliateMarketing')}</h2>
        <button
          onClick={() => setShowAffiliateDialog(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
        >
          {t('addAffiliateLink')}
        </button>
      </div>

      {affiliateError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg dark:bg-red-900/30 dark:text-red-300">
          {affiliateError}
        </div>
      )}

      {links.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔗</div>
          <p className="text-gray-500 dark:text-gray-400">
            {t('noData')}
          </p>
          <button
            onClick={() => setShowAffiliateDialog(true)}
            className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            {t('addAffiliateLink')}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {links.map((link) => (
            <AffiliateLinkCard
              key={link.id}
              link={link}
              onCopy={copyToClipboard}
              copiedLink={copiedLink}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default LinksTab;
