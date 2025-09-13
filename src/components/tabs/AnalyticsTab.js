import React from 'react';
import StatCard from '../StatCard';
import Chart from '../Chart';
import ProductPerformanceCard from '../ProductPerformanceCard';
import PlatformPerformanceCard from '../PlatformPerformanceCard';
import { Utils } from '../../utils';

const AnalyticsTab = ({ analyticsLoading, t, analyticsData }) => (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{t('analyticsDashboard')}</h2>
      {analyticsLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4">{t('loading')}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title={t('totalEarnings')}
              value={Utils.formatCurrency(analyticsData?.totalEarnings || 0)}
              icon="💰"
              color="blue"
              trend={12.5}
            />
            <StatCard
              title={t('totalViews')}
              value={Utils.formatNumber(analyticsData?.totalViews || 0)}
              icon="👁️"
              color="green"
              trend={8.2}
            />
            <StatCard
              title={t('conversions')}
              value={Utils.formatNumber(analyticsData?.conversions || 0)}
              icon="🔄"
              color="purple"
              trend={15.7}
            />
            <StatCard
              title={t('ctr')}
              value={(analyticsData?.ctr || '0') + '%'}
              icon="📈"
              color="orange"
              trend={5.3}
            />
          </div>

          {/* Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Chart
              data={Utils.generateChartData(analyticsData?.dailyRevenue || [], 'revenue')}
              title={t('dailyRevenue')}
              color="blue"
            />
            <Chart
              data={Utils.generateChartData(analyticsData?.dailyRevenue || [], 'views')}
              title={t('dailyViews')}
              color="green"
            />
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800 mb-8">
            <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{t('topProducts')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(analyticsData?.topProducts || []).map((product, index) => (
                <ProductPerformanceCard key={index} product={product} t={t} />
              ))}
            </div>
          </div>

          {/* Platform Performance */}
          <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
            <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{t('platformPerformance')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(analyticsData?.platformPerformance || {}).map(([platform, data]) => (
                <PlatformPerformanceCard key={platform} platform={platform} data={data} t={t} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);

export default AnalyticsTab;
