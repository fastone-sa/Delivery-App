import React from 'react';
import { Constants } from '../../constants';
import KlingJobCard from '../KlingJobCard';

const KlingTab = ({
  videoForm,
  setVideoForm,
  t,
  handleApplyTemplate,
  handleGenerateVideo,
  generating,
  klingJobs,
  handleCheckStatus,
  startPolling,
  stopPolling,
  onRetry,
  onPublish,
  setActiveTab,
  onGeneratePreview
}) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('generateWithAI')}</h2>
      <div className="space-y-4">
        {/* AI Model Selection */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {t('aiModels')}
          </label>
          <select
            value={videoForm.model}
            onChange={(e) => setVideoForm({...videoForm, model: e.target.value})}
            className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {Constants.AI_MODELS.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name} - {model.description}
              </option>
            ))}
          </select>
        </div>

        {/* Video Templates */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {t('videoTemplates')}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            {Constants.VIDEO_TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => handleApplyTemplate(template)}
                className={`p-3 text-left rounded-lg border transition-colors duration-300 ${
                  videoForm.template === template.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-400'
                    : 'border-gray-300 hover:border-gray-400 bg-gray-50 dark:border-gray-700 dark:hover:border-gray-600 dark:bg-gray-700'
                }`}
              >
                <h4 className="font-medium">{template.name}</h4>
                <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
                  {videoForm.language === 'ar' ? template.promptAr : template.promptEn}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {t('promptAr')}
          </label>
          <textarea
            value={videoForm.promptAr}
            onChange={(e) => setVideoForm({...videoForm, promptAr: e.target.value})}
            placeholder={t('promptAr')}
            rows="3"
            className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          {videoForm.template && (
            <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">{t('replaceProduct')}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {t('promptEn')}
          </label>
          <textarea
            value={videoForm.promptEn}
            onChange={(e) => setVideoForm({...videoForm, promptEn: e.target.value})}
            placeholder={t('promptEn')}
            rows="3"
            className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {t('duration')}
            </label>
            <select
              value={videoForm.duration}
              onChange={(e) => setVideoForm({...videoForm, duration: parseInt(e.target.value)})}
              className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {Constants.KLING_AI.DURATIONS.map(duration => (
                <option key={duration} value={duration}>
                  {duration} {t('seconds')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {t('ratio')}
            </label>
            <select
              value={videoForm.ratio}
              onChange={(e) => setVideoForm({...videoForm, ratio: e.target.value})}
              className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {Constants.KLING_AI.RATIOS.map(ratio => (
                <option key={ratio} value={ratio}>
                  {ratio} {t('aspectRatio')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {t('videoQuality')}
            </label>
            <select
              value={videoForm.quality}
              onChange={(e) => setVideoForm({...videoForm, quality: e.target.value})}
              className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="high">{t('high')}</option>
              <option value="medium">{t('medium')}</option>
              <option value="low">{t('low')}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              {t('style')}
            </label>
            <select
              value={videoForm.style}
              onChange={(e) => setVideoForm({...videoForm, style: e.target.value})}
              className="w-full p-3 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="realistic">{t('realistic')}</option>
              <option value="cartoon">{t('cartoon')}</option>
              <option value="cinematic">{t('cinematic')}</option>
            </select>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={videoForm.watermark}
              onChange={(e) => setVideoForm({...videoForm, watermark: e.target.checked})}
              className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
            />
            <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">{t('watermark')}</label>
          </div>
          <button
            onClick={onGeneratePreview}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors duration-300"
          >
            {t('generatePreview')}
          </button>
        </div>
        <button
          onClick={handleGenerateVideo}
          disabled={generating || (!videoForm.promptAr && !videoForm.promptEn)}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-3 rounded-lg font-medium transition-colors duration-300 disabled:opacity-50"
        >
          {generating ? t('generating') : t('generateWithAI')}
        </button>
      </div>
    </div>

    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('videoGenerationHistory')}</h2>
      {generating && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500 mr-3"></div>
            <span className="text-blue-700 dark:text-blue-300">{t('generating')}...</span>
          </div>
        </div>
      )}
      {klingJobs.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🤖</div>
          <p className="text-gray-500 dark:text-gray-400">
            {t('noData')}
          </p>
          <button
            onClick={() => setActiveTab('kling')}
            className="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            {t('createNewVideo')}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {klingJobs.map((job) => (
            <KlingJobCard
              key={job.jobId}
              job={job}
              onCheckStatus={handleCheckStatus}
              onStartAutoCheck={startPolling}
              onStopAutoCheck={stopPolling}
              onRetry={onRetry}
              onPublish={onPublish}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default KlingTab;
