import { useState, useCallback } from 'react';
import { ApiService } from '../services/apiService';

// Custom Hook for Chatbot Management
const useChatbotManager = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sendingDM, setSendingDM] = useState(false);

  const setupChatbotRule = useCallback(async (ruleName, triggerKeyword, response, active = true) => {
    setLoading(true);
    setError(null);

    try {
      if (!ruleName || !triggerKeyword || !response) {
        throw new Error('All fields are required');
      }

      const rule = await ApiService.setupChatbotRule(ruleName, triggerKeyword, response);
      setRules(prev => [rule, ...prev]);
      return rule;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const sendAutoDM = useCallback(async (userId, message, platform) => {
    setSendingDM(true);
    setError(null);

    try {
      if (!userId || !message) {
        throw new Error('User ID and message are required');
      }

      const result = await ApiService.sendAutoDM(userId, message, platform);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSendingDM(false);
    }
  }, []);

  return {
    rules,
    loading,
    error,
    sendingDM,
    setupChatbotRule,
    sendAutoDM
  };
};

export default useChatbotManager;
