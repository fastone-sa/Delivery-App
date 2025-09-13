import React from 'react';
import { Constants } from '../constants';
import { Utils } from '../utils';

// Component: PlatformPerformanceCard with enhanced UI
const PlatformPerformanceCard = ({ platform, data, t }) => {
  const platformData = Constants.PLATFORMS.find(p => p.id === platform);

  return (
    <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center mb-3">
        <div className="text-2xl mr-2">{platformData?.icon}</div>
        <h3 className="font-bold text-gray-800 dark:text-white">{platformData?.name}</h3>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('revenue')}</p>
          <p className="font-medium text-gray-800 dark:text-white">{Utils.formatCurrency(data.revenue)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('views')}</p>
          <p className="font-medium text-gray-800 dark:text-white">{Utils.formatNumber(data.views)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('ctr')}</p>
          <p className="font-medium text-gray-800 dark:text-white">{data.ctr}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('conversionRate')}</p>
          <p className="font-medium text-gray-800 dark:text-white">{data.conversionRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default PlatformPerformanceCard;
