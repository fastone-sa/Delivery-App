import { useState, useCallback } from 'react';
import { Utils } from '../utils';
import { ApiService } from '../services/apiService';

// Custom Hook for Affiliate Management
const useAffiliateManager = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatingLink, setGeneratingLink] = useState(false);
  const [shorteningLink, setShorteningLink] = useState(false);

  const generateAffiliateLink = useCallback(async (platform, productId, options = {}) => {
    setGeneratingLink(true);
    setError(null);

    try {
      if (!platform || !productId) {
        throw new Error('Platform and Product ID are required');
      }

      const link = await Utils.generateAffiliateLink(platform, productId, options);
      return link;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setGeneratingLink(false);
    }
  }, []);

  const createAffiliateLink = useCallback(async (title, url, commission, platform) => {
    setLoading(true);
    setError(null);

    try {
      if (!title || !url || !commission || !platform) {
        throw new Error('All fields are required');
      }

      if (isNaN(commission) || commission < 0 || commission > 100) {
        throw new Error('Commission rate must be between 0 and 100');
      }

      const link = await ApiService.createAffiliateLink(title, url, commission, platform);
      setLinks(prev => [link, ...prev]);
      return link;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const shortenUrl = useCallback(async (longUrl, source, campaign) => {
    setShorteningLink(true);
    setError(null);

    try {
      if (!longUrl) {
        throw new Error('Long URL is required');
      }

      const shortUrl = await ApiService.shortenUrl(longUrl, source, campaign);
      return shortUrl;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setShorteningLink(false);
    }
  }, []);

  return {
    links,
    loading,
    error,
    generatingLink,
    shorteningLink,
    generateAffiliateLink,
    createAffiliateLink,
    shortenUrl
  };
};

export default useAffiliateManager;
