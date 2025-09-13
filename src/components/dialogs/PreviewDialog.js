import React from 'react';

const PreviewDialog = ({ t, videoForm, onClose }) => (
  <>
    <div className="space-y-4">
      <p><strong>{t('promptAr')}:</strong> {videoForm.promptAr || 'N/A'}</p>
      <p><strong>{t('promptEn')}:</strong> {videoForm.promptEn || 'N/A'}</p>
      <p><strong>{t('duration')}:</strong> {videoForm.duration} {t('seconds')}</p>
      <p><strong>{t('ratio')}:</strong> {videoForm.ratio}</p>
      <p><strong>{t('videoQuality')}:</strong> {videoForm.quality}</p>
      <p><strong>{t('style')}:</strong> {videoForm.style}</p>
      <p><strong>{t('watermark')}:</strong> {videoForm.watermark ? t('yes') : t('no')}</p>
      <p><strong>{t('aiModels')}:</strong> {videoForm.model}</p>
    </div>
    <div className="flex justify-end space-x-3 mt-6">
      <button
        onClick={onClose}
        className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
      >
        {t('close')}
      </button>
    </div>
  </>
);

export default PreviewDialog;
