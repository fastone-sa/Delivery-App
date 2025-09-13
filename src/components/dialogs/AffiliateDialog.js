import React from 'react';
import { Constants } from '../../constants';

const AffiliateDialog = ({
  t,
  affiliateForm,
  setAffiliateForm,
  handleGenerateAffiliateLink,
  generatingLink,
  handleAddAffiliateLink,
  affiliateLoading,
  onClose,
}) => (
  <>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('affiliateNetwork')}
        </label>
        <select
          value={affiliateForm.network}
          onChange={(e) => setAffiliateForm({...affiliateForm, network: e.target.value})}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          {Constants.AFFILIATE_NETWORKS.map((network) => (
            <option key={network.id} value={network.id}>
              {network.name} ({network.commissionRange})
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('productId')}
        </label>
        <input
          type="text"
          value={affiliateForm.productId}
          onChange={(e) => setAffiliateForm({...affiliateForm, productId: e.target.value})}
          placeholder={t('productId')}
          className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>
      <button
        onClick={handleGenerateAffiliateLink}
        disabled={generatingLink}
        className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg font-medium transition-colors duration-300 disabled:opacity-50"
      >
        {generatingLink ? t('generating') : t('generate')}
      </button>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
          {t('addAffiliateLink')}
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('linkTitle')}
            </label>
            <input
              type="text"
              value={affiliateForm.title}
              onChange={(e) => setAffiliateForm({...affiliateForm, title: e.target.value})}
              placeholder={t('linkTitle')}
              className="w-full p-2 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('productUrl')}
            </label>
            <input
              type="url"
              value={affiliateForm.url}
              onChange={(e) => setAffiliateForm({...affiliateForm, url: e.target.value})}
              placeholder={t('productUrl')}
              className="w-full p-2 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('commissionRate')}
            </label>
            <input
              type="number"
              value={affiliateForm.commission}
              onChange={(e) => setAffiliateForm({...affiliateForm, commission: e.target.value})}
              placeholder={t('commissionRate')}
              className="w-full p-2 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              {t('platform')}
            </label>
            <select
              value={affiliateForm.platform}
              onChange={(e) => setAffiliateForm({...affiliateForm, platform: e.target.value})}
              className="w-full p-2 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">{t('selectPlatform')}</option>
              {Constants.PLATFORMS.map((platform) => (
                <option key={platform.id} value={platform.id}>
                  {platform.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>

    <div className="flex space-x-3 mt-6">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
      >
        {t('cancel')}
      </button>
      <button
        onClick={handleAddAffiliateLink}
        disabled={affiliateLoading}
        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-300 disabled:opacity-50"
      >
        {affiliateLoading ? t('saving') : t('save')}
      </button>
    </div>
  </>
);

export default AffiliateDialog;
