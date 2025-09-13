import React from 'react';
import { Utils } from '../utils';

// Component: ProductPerformanceCard with enhanced UI
const ProductPerformanceCard = ({ product, t }) => (
  <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700">
    <h3 className="font-bold text-gray-800 dark:text-white mb-2">{product.name}</h3>
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('sales')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{product.sales}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('revenue')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{Utils.formatCurrency(product.revenue)}</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('conversionRate')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{product.conversionRate}%</p>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{t('avgOrderValue')}</p>
        <p className="font-medium text-gray-800 dark:text-white">{Utils.formatCurrency(product.avgOrderValue)}</p>
      </div>
    </div>
  </div>
);

export default ProductPerformanceCard;
