import React from 'react';

// Component: KlingJobCard with enhanced UI
const KlingJobCard = ({ job, onCheckStatus, onStartAutoCheck, onStopAutoCheck, onRetry, onPublish, t }) => (
  <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
    <div className="flex justify-between items-start mb-3">
      <h3 className="font-bold text-gray-800 dark:text-white">
        {job.promptAr ? job.promptAr.substring(0, 30) : job.promptEn.substring(0, 30)}...
      </h3>
      <div className="flex items-center space-x-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          job.status === 'completed'
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : job.status === 'failed'
              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
        }`}>
          {t(job.status)}
        </span>
        {job.model && (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium">
            {job.model.toUpperCase()}
          </span>
        )}
      </div>
    </div>

    <div className="mb-3">
      {job.promptAr && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>{t('promptAr')}:</strong> {job.promptAr}
        </p>
      )}
      {job.promptEn && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>{t('promptEn')}:</strong> {job.promptEn}
        </p>
      )}
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('duration')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{job.duration} {t('seconds')}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('ratio')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{job.ratio}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('progress')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{job.progress || 0}%</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('jobId')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{job.jobId.substring(0, 10)}...</p>
      </div>
    </div>

    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-4">
      <div className="bg-blue-600 h-2.5 rounded-full" style={{width: `${job.progress || 0}%`}}></div>
    </div>

    <div className="flex flex-wrap gap-2">
      {job.status === 'processing' && (
        <button
          onClick={() => onCheckStatus(job.jobId)}
          className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('checkStatus')}
        </button>
      )}

      {job.status === 'processing' && (
        <button
          onClick={() => onStartAutoCheck(job.jobId)}
          className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('autoCheck')}
        </button>
      )}

      {job.status === 'processing' && (
        <button
          onClick={() => onStopAutoCheck(job.jobId)}
          className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('stopChecking')}
        </button>
      )}

      {job.status === 'completed' && job.videoUrl && (
        <a
          href={job.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('download')}
        </a>
      )}

      {job.status === 'failed' && (
        <button
          onClick={() => onRetry(job)}
          className="px-3 py-1 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('retryFailed')}
        </button>
      )}

      {job.status === 'completed' && (
        <button
          onClick={() => onPublish({id: job.jobId, ...job})}
          className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors duration-300"
        >
          {t('publish')}
        </button>
      )}
    </div>
  </div>
);

export default KlingJobCard;
