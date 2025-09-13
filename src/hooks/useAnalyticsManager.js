import { useState, useCallback } from 'react';
import { ApiService } from '../services/apiService';

// Custom Hook for Analytics
const useAnalyticsManager = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await ApiService.getAnalytics();
      setAnalyticsData(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    analyticsData,
    loading,
    error,
    loadAnalytics
  };
};

export default useAnalyticsManager;
