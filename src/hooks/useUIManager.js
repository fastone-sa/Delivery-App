import { useState, useCallback } from 'react';
import { translations } from '../localization/translations';

// Custom Hook for UI State Management
const useUIManager = () => {
  const [language, setLanguage] = useState('ar');
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [modal, setModal] = useState({ view: null, data: {} });
  const [copiedLink, setCopiedLink] = useState(null);
  const [snackbar, setSnackbar] = useState({ show: false, message: '', type: 'info' });
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoForm, setVideoForm] = useState({
    promptAr: '',
    promptEn: '',
    duration: 6,
    ratio: "9:16",
    watermark: false,
    template: '',
    model: 'kling',
    quality: 'high',
    style: 'cinematic'
  });
  const [affiliateForm, setAffiliateForm] = useState({
    title: '',
    url: '',
    commission: '',
    platform: '',
    productId: '',
    network: 'amazon'
  });
  const [chatbotForm, setChatbotForm] = useState({
    ruleName: '',
    triggerKeyword: '',
    response: '',
    active: true
  });
  const [publishForm, setPublishForm] = useState({
    captionAr: '',
    captionEn: '',
    hashtags: [],
    affiliateLink: '',
    platforms: [],
    schedule: false,
    scheduleTime: ''
  });
  const [captionForm, setCaptionForm] = useState({
    productName: '',
    locale: 'ar'
  });
  const [shortenForm, setShortenForm] = useState({
    longUrl: '',
    source: '',
    campaign: ''
  });
  const [autoDMForm, setAutoDMForm] = useState({
    triggerKeyword: '',
    messageTemplate: '',
    locale: 'ar'
  });

  const openModal = (view, data = {}) => setModal({ view, data });
  const closeModal = () => setModal({ view: null, data: {} });

  const t = useCallback((key) => {
    return translations[language][key] || key;
  }, [language]);

  const showSnackbar = useCallback((message, type = 'info') => {
    setSnackbar({ show: true, message, type });
    setTimeout(() => {
      setSnackbar(prev => ({ ...prev, show: false }));
    }, 3000);
  }, []);

  const copyToClipboard = useCallback((text, key = null) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLink(key);
      showSnackbar(t('copied'), 'success');
      setTimeout(() => setCopiedLink(null), 2000);
    }).catch(err => {
      showSnackbar(t('error'), 'error');
    });
  }, [showSnackbar, t]);

  const handleApplyTemplate = useCallback((template) => {
    const product = "{product}";
    setVideoForm(prev => ({
      ...prev,
      promptAr: template.promptAr.replace('{product}', product),
      promptEn: template.promptEn.replace('{product}', product),
      template: template.id
    }));
  }, []);

  const togglePlatformSelection = useCallback((platformId) => {
    setPublishForm(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platformId)
        ? prev.platforms.filter(id => id !== platformId)
        : [...prev.platforms, platformId]
    }));
  }, []);

  return {
    language,
    setLanguage,
    theme,
    setTheme,
    activeTab,
    setActiveTab,
    modal,
    openModal,
    closeModal,
    copiedLink,
    snackbar,
    selectedVideo,
    setSelectedVideo,
    videoForm,
    setVideoForm,
    affiliateForm,
    setAffiliateForm,
    chatbotForm,
    setChatbotForm,
    publishForm,
    setPublishForm,
    captionForm,
    setCaptionForm,
    shortenForm,
    setShortenForm,
    autoDMForm,
    setAutoDMForm,
    t,
    showSnackbar,
    copyToClipboard,
    handleApplyTemplate,
    togglePlatformSelection
  };
};

export default useUIManager;
