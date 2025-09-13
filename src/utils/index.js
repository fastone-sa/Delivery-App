import ApiService from '../services/apiService';
import AppError from './AppError';

const Utils = {
  validateEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  formatCurrency: (amount, language = 'en') => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  },

  formatDate: (dateString, language = 'en') => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  formatDateTime: (dateString, language = 'en') => {
    const date = new Date(dateString);
    return date.toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  generateId: () => Math.random().toString(36).substr(2, 9),

  formatNumber: (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  },

  createKlingRequest: (promptAr, promptEn, duration = 6, ratio = "9:16", watermark = false) => {
    return {
      promptAr: promptAr,
      promptEn: promptEn,
      duration: duration,
      ratio: ratio,
      watermark: watermark
    };
  },

  buildCaption: (captionAr, captionEn, hashtags, affiliateLink, language = 'en') => {
    const caption = language === 'ar' ? captionAr : captionEn;
    const finalCaption = caption.replace('{affiliateLink}', affiliateLink);
    const hashtagString = hashtags.join(' ');
    return `${finalCaption}\n\n${hashtagString}`;
  },

  async generateAffiliateLink(platform, productId, options = {}) {
    try {
      switch(platform) {
        case 'amazon':
          return await ApiService.generateAmazonLink(productId, options);
        case 'aliexpress':
          return await ApiService.generateAliExpressLink(productId, options);
        case 'tiktokshop':
          return await ApiService.generateTikTokShopLink(productId, options);
        default:
          return `https://example.com/product/${productId}`;
      }
    } catch (error) {
      throw new AppError('Failed to generate affiliate link', 'AFFILIATE_LINK_ERROR', { platform, productId });
    }
  },

  async shortenUrl(longUrl, source, campaign) {
    try {
      return await ApiService.shortenUrl(longUrl, source, campaign);
    } catch (error) {
      throw new AppError('Failed to shorten URL', 'URL_SHORTEN_ERROR', { longUrl });
    }
  },

  async generateCaption(productName, locale = 'en') {
    try {
      return await ApiService.generateCaption(productName, locale);
    } catch (error) {
      throw new AppError('Failed to generate caption', 'CAPTION_GENERATION_ERROR', { productName });
    }
  },

  calculateProgress: (current, total) => {
    return Math.min(100, Math.max(0, Math.round((current / total) * 100)));
  },

  formatDuration: (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },

  // Calculate ROI
  calculateROI: (revenue, cost) => {
    if (cost === 0) return 0;
    return ((revenue - cost) / cost * 100).toFixed(2);
  },

  // Format percentage
  formatPercentage: (value) => {
    return `${parseFloat(value).toFixed(2)}%`;
  },

  // Generate random color
  getRandomColor: () => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500',
      'bg-red-500', 'bg-yellow-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  },

  // Generate chart data for analytics
  generateChartData: (data, metric) => {
    return data.map(item => ({
      x: item.date || item.month,
      y: item[metric] || 0
    }));
  }
};

export default Utils;
