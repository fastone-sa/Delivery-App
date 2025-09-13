import React from 'react';
import StatCard from '../StatCard';
import Chart from '../Chart';
import SocialMediaCard from '../SocialMediaCard';
import PlatformPerformanceCard from '../PlatformPerformanceCard';
import ProductPerformanceCard from '../ProductPerformanceCard';
import { Utils } from '../../utils';

const DashboardTab = ({ analyticsLoading, t, analyticsData, copyToClipboard, copiedLink }) => {
  if (analyticsLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4">{t('loading')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t('totalEarnings')}
          value={Utils.formatCurrency(analyticsData?.totalEarnings || 0)}
          icon="💰"
          color="blue"
          subtitle={t('monthlyEarnings')}
          trend={12.5}
        />
        <StatCard
          title={t('totalViews')}
          value={Utils.formatNumber(analyticsData?.totalViews || 0)}
          icon="👁️"
          color="green"
          subtitle={t('totalClicks') + ': ' + Utils.formatNumber(analyticsData?.totalClicks || 0)}
          trend={8.2}
        />
        <StatCard
          title={t('conversions')}
          value={Utils.formatNumber(analyticsData?.conversions || 0)}
          icon="🔄"
          color="purple"
          subtitle={t('conversionRate') + ': ' + (analyticsData?.conversionRate || '0') + '%'}
          trend={15.7}
        />
        <StatCard
          title={t('ctr')}
          value={(analyticsData?.ctr || '0') + '%'}
          icon="📈"
          color="orange"
          subtitle={t('clicks') + ': ' + Utils.formatNumber(analyticsData?.totalClicks || 0)}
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

      {/* Social Media Overview */}
      <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800 mb-8">
        <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{t('yourChannels')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(analyticsData?.socialMediaStats || {}).map(([platform, data]) => (
            <SocialMediaCard
              key={platform}
              platform={platform}
              data={data}
              onCopy={copyToClipboard}
              copiedLink={copiedLink}
              t={t}
            />
          ))}
        </div>
      </div>

      {/* Performance Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform Performance */}
        <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{t('platformPerformance')}</h3>
          <div className="space-y-4">
            {Object.entries(analyticsData?.platformPerformance || {}).map(([platform, data]) => (
              <PlatformPerformanceCard
                key={platform}
                platform={platform}
                data={data}
                t={t}
              />
            ))}
          </div>
        </div>

        {/* Top Performing Products */}
        <div className="bg-white rounded-xl shadow-lg p-6 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">{t('topProducts')}</h3>
          <div className="space-y-4">
            {(analyticsData?.topProducts || []).slice(0, 5).map((product, index) => (
              <ProductPerformanceCard
                key={index}
                product={product}
                t={t}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
