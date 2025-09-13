import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Constants } from './constants';
import { Utils } from './utils';
import { ApiService } from './services/apiService';
import useUIManager from './hooks/useUIManager';
import useVideoManager from './hooks/useVideoManager';
import useAffiliateManager from './hooks/useAffiliateManager';
import useChatbotManager from './hooks/useChatbotManager';
import useAnalyticsManager from './hooks/useAnalyticsManager';
import StatCard from './components/StatCard';
import VideoCard from './components/VideoCard';
import KlingJobCard from './components/KlingJobCard';
import AffiliateLinkCard from './components/AffiliateLinkCard';
import ChatbotRuleCard from './components/ChatbotRuleCard';
import SocialMediaCard from './components/SocialMediaCard';
import ProductPerformanceCard from './components/ProductPerformanceCard';
import PlatformPerformanceCard from './components/PlatformPerformanceCard';
import Chart from './components/Chart';
import DashboardTab from './components/tabs/DashboardTab';
import KlingTab from './components/tabs/KlingTab';
import VideosTab from './components/tabs/VideosTab';
import LinksTab from './components/tabs/LinksTab';
import PublishTab from './components/tabs/PublishTab';
import ChatbotTab from './components/tabs/ChatbotTab';
import AnalyticsTab from './components/tabs/AnalyticsTab';
import SettingsTab from './components/tabs/SettingsTab';
import Modal from './components/Modal';
import PublishDialog from './components/dialogs/PublishDialog';
import AffiliateDialog from './components/dialogs/AffiliateDialog';
import CaptionDialog from './components/dialogs/CaptionDialog';
import ShortenDialog from './components/dialogs/ShortenDialog';
import ChatbotDialog from './components/dialogs/ChatbotDialog';
import AutoDMDialog from './components/dialogs/AutoDMDialog';
import PreviewDialog from './components/dialogs/PreviewDialog';




















// Main App Component with enhanced features
const App = () => {
  // Initialize custom hooks
  const uiManager = useUIManager();
  const videoManager = useVideoManager();
  const affiliateManager = useAffiliateManager();
  const chatbotManager = useChatbotManager();
  const analyticsManager = useAnalyticsManager();

  const {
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
  } = uiManager;

  const {
    videos,
    klingJobs,
    generating,
    publishing,
    error: videoError,
    generateVideoWithKling,
    uploadToFirebase,
    publishToPlatforms,
    startPolling,
    stopPolling
  } = videoManager;

  const {
    links,
    loading: affiliateLoading,
    error: affiliateError,
    generatingLink,
    shorteningLink,
    generateAffiliateLink,
    createAffiliateLink,
    shortenUrl
  } = affiliateManager;

  const {
    rules,
    loading: chatbotLoading,
    error: chatbotError,
    sendingDM,
    setupChatbotRule,
    sendAutoDM
  } = chatbotManager;

  const {
    analyticsData,
    loading: analyticsLoading,
    error: analyticsError,
    loadAnalytics
  } = analyticsManager;

  // Load analytics on mount
  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  // Handlers
  const handleGenerateVideo = async () => {
    if (!videoForm.promptAr && !videoForm.promptEn) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      await generateVideoWithKling(
        videoForm.promptAr,
        videoForm.promptEn,
        videoForm.duration,
        videoForm.ratio,
        videoForm.watermark,
        videoForm.model
      );

      // Reset form but keep template
      setVideoForm(prev => ({
        ...prev,
        promptAr: '',
        promptEn: '',
        duration: 6,
        ratio: "9:16",
        watermark: false,
        quality: 'high',
        style: 'cinematic'
      }));

      showSnackbar(t('videoCreated'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };


  const handlePublishVideo = (video) => {
    // Set default values for publish form
    setPublishForm({
      captionAr: video.promptAr ? `🔥 ${video.promptAr.substring(0, 50)}... 🎁 {affiliateLink}` : '',
      captionEn: video.promptEn ? `🔥 ${video.promptEn.substring(0, 50)}... 🎁 {affiliateLink}` : '',
      hashtags: language === 'ar' ? Constants.HASHTAGS.ar : Constants.HASHTAGS.en,
      affiliateLink: '',
      platforms: [],
      schedule: false,
      scheduleTime: ''
    });
    setSelectedVideo(video);
    openModal('publish');
  };

  const handleConfirmPublish = async () => {
    if (!selectedVideo || publishForm.platforms.length === 0) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      const result = await publishToPlatforms(
        selectedVideo.id,
        publishForm.captionAr,
        publishForm.captionEn,
        publishForm.hashtags,
        publishForm.affiliateLink,
        publishForm.platforms
      );

      closeModal();
      showSnackbar(t('videoPublished'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleGenerateAffiliateLink = async () => {
    if (!affiliateForm.productId || !affiliateForm.network) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      const link = await generateAffiliateLink(
        affiliateForm.network,
        affiliateForm.productId,
        {}
      );

      setAffiliateForm(prev => ({
        ...prev,
        url: link
      }));

      showSnackbar(t('linkGenerated'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleAddAffiliateLink = async () => {
    if (!affiliateForm.title || !affiliateForm.url || !affiliateForm.commission || !affiliateForm.platform) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      await createAffiliateLink(
        affiliateForm.title,
        affiliateForm.url,
        affiliateForm.commission,
        affiliateForm.platform
      );

      setAffiliateForm({
        title: '',
        url: '',
        commission: '',
        platform: '',
        productId: '',
        network: 'amazon'
      });

      closeModal();
      showSnackbar(t('linkAdded'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleGenerateCaption = async () => {
    if (!captionForm.productName) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      const captionData = await ApiService.generateCaption(captionForm.productName, captionForm.locale);

      setPublishForm(prev => ({
        ...prev,
        captionAr: captionForm.locale === 'ar' ? captionData.caption : prev.captionAr,
        captionEn: captionForm.locale === 'en' ? captionData.caption : prev.captionEn,
        hashtags: captionData.hashtags
      }));

      closeModal();
      showSnackbar(t('generatedCaption'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleShortenLink = async () => {
    if (!shortenForm.longUrl) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      const shortUrl = await shortenUrl(
        shortenForm.longUrl,
        shortenForm.source,
        shortenForm.campaign
      );

      copyToClipboard(shortUrl);
      setShortenForm({
        longUrl: '',
        source: '',
        campaign: ''
      });

      closeModal();
      showSnackbar(t('linkShortened'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleSetupChatbot = async () => {
    if (!chatbotForm.ruleName || !chatbotForm.triggerKeyword || !chatbotForm.response) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      await setupChatbotRule(
        chatbotForm.ruleName,
        chatbotForm.triggerKeyword,
        chatbotForm.response,
        chatbotForm.active
      );

      setChatbotForm({
        ruleName: '',
        triggerKeyword: '',
        response: '',
        active: true
      });

      closeModal();
      showSnackbar(t('chatbotRuleAdded'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  const handleSetupAutoDM = async () => {
    if (!autoDMForm.triggerKeyword) {
      showSnackbar(t('required'), 'error');
      return;
    }

    try {
      // Create message template if not provided
      const message = autoDMForm.messageTemplate ||
        (autoDMForm.locale === 'ar'
          ? t('thanksGiftAr') + ' {affiliateLink}'
          : t('thanksGift') + ' {affiliateLink}');

      await setupChatbotRule(
        `Auto DM - ${autoDMForm.triggerKeyword}`,
        autoDMForm.triggerKeyword,
        message
      );

      setAutoDMForm({
        triggerKeyword: '',
        messageTemplate: '',
        locale: 'ar'
      });

      closeModal();
      showSnackbar(t('autoDMEnabled'), 'success');
    } catch (error) {
      showSnackbar(error.message || t('error'), 'error');
    }
  };

  // Render
  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gray-900 text-white'
          : 'bg-gray-50 text-gray-900'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <header className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-3xl text-blue-500 mr-3">💰</div>
              <h1 className="text-2xl font-bold">{t('appTitle')}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="px-3 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="light">{t('light')}</option>
                <option value="dark">{t('dark')}</option>
              </select>
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="px-4 py-2 rounded-lg border bg-white border-gray-300 text-gray-900 hover:bg-gray-100 transition-colors duration-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:bg-gray-600"
              >
                {t('switchLanguage')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {[
              { id: 'dashboard', label: t('dashboard'), icon: '📊' },
              { id: 'kling', label: t('klingAI'), icon: '🤖' },
              { id: 'videos', label: t('videos'), icon: '🎬' },
              { id: 'links', label: t('links'), icon: '🔗' },
              { id: 'publish', label: t('autoPublish'), icon: '📤' },
              { id: 'chatbot', label: t('chatbot'), icon: '💬' },
              { id: 'analytics', label: t('analytics'), icon: '📈' },
              { id: 'settings', label: t('settings'), icon: '⚙️' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center py-3 px-4 font-medium text-sm transition-colors duration-300 whitespace-nowrap ${
                  activeTab === item.id
                    ? theme === 'dark'
                      ? 'bg-gray-700 text-blue-400 border-b-2 border-blue-400'
                      : 'bg-white text-blue-600 border-b-2 border-blue-500'
                    : theme === 'dark'
                      ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardTab
            analyticsLoading={analyticsLoading}
            t={t}
            analyticsData={analyticsData}
            copyToClipboard={copyToClipboard}
            copiedLink={copiedLink}
          />
        )}

        {activeTab === 'kling' && (
          <KlingTab
            videoForm={videoForm}
            setVideoForm={setVideoForm}
            t={t}
            language={language}
            handleApplyTemplate={handleApplyTemplate}
            handleGenerateVideo={handleGenerateVideo}
            generating={generating}
            klingJobs={klingJobs}
            handleCheckStatus={async (jobId) => {
              try {
                const status = await videoManager.checkVideoStatus(jobId);
                showSnackbar(t('jobStatus') + ': ' + status.status, 'info');
              } catch (error) {
                showSnackbar(error.message || t('error'), 'error');
              }
            }}
            startPolling={videoManager.startPolling}
            stopPolling={videoManager.stopPolling}
            onRetry={handleGenerateVideo}
            onPublish={handlePublishVideo}
            setActiveTab={setActiveTab}
            onGeneratePreview={() => openModal('preview')}
          />
        )}

        {activeTab === 'videos' && (
          <VideosTab
            videoError={videoError}
            videos={videos}
            handlePublishVideo={handlePublishVideo}
            uploadToFirebase={uploadToFirebase}
            t={t}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'links' && (
          <LinksTab
            affiliateError={affiliateError}
            links={links}
            copyToClipboard={copyToClipboard}
            copiedLink={copiedLink}
            t={t}
            setShowAffiliateDialog={() => openModal('affiliate')}
          />
        )}

        {activeTab === 'publish' && (
          <PublishTab
            t={t}
            setShowCaptionDialog={() => openModal('caption')}
            setShowShortenDialog={() => openModal('shorten')}
            setShowAutoDMDialog={() => openModal('autoDM')}
          />
        )}

        {activeTab === 'chatbot' && (
          <ChatbotTab
            chatbotError={chatbotError}
            rules={rules}
            t={t}
            setShowChatbotDialog={() => openModal('chatbot')}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsTab
            analyticsLoading={analyticsLoading}
            t={t}
            analyticsData={analyticsData}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            t={t}
            setTheme={setTheme}
            theme={theme}
            setLanguage={setLanguage}
            language={language}
            copyToClipboard={copyToClipboard}
            copiedLink={copiedLink}
          />
        )}
      </main>

      <Modal
        isOpen={!!modal.view}
        onClose={closeModal}
        title={t(modal.view + 'Title') || ''}
      >
        {
          {
            'publish': <PublishDialog
              t={t}
              publishForm={publishForm}
              setPublishForm={setPublishForm}
              togglePlatformSelection={togglePlatformSelection}
              handleConfirmPublish={handleConfirmPublish}
              publishing={publishing}
              onClose={closeModal}
            />,
            'affiliate': <AffiliateDialog
              t={t}
              affiliateForm={affiliateForm}
              setAffiliateForm={setAffiliateForm}
              handleGenerateAffiliateLink={handleGenerateAffiliateLink}
              generatingLink={generatingLink}
              handleAddAffiliateLink={handleAddAffiliateLink}
              affiliateLoading={affiliateLoading}
              onClose={closeModal}
            />,
            'caption': <CaptionDialog
              t={t}
              captionForm={captionForm}
              setCaptionForm={setCaptionForm}
              handleGenerateCaption={handleGenerateCaption}
              onClose={closeModal}
            />,
            'shorten': <ShortenDialog
              t={t}
              shortenForm={shortenForm}
              setShortenForm={setShortenForm}
              handleShortenLink={handleShortenLink}
              shorteningLink={shorteningLink}
              onClose={closeModal}
            />,
            'chatbot': <ChatbotDialog
              t={t}
              chatbotForm={chatbotForm}
              setChatbotForm={setChatbotForm}
              handleSetupChatbot={handleSetupChatbot}
              chatbotLoading={chatbotLoading}
              onClose={closeModal}
            />,
            'autoDM': <AutoDMDialog
              t={t}
              autoDMForm={autoDMForm}
              setAutoDMForm={setAutoDMForm}
              handleSetupAutoDM={handleSetupAutoDM}
              onClose={closeModal}
            />,
            'preview': <PreviewDialog
              t={t}
              videoForm={videoForm}
              onClose={closeModal}
            />
          }[modal.view]
        }
      </Modal>

      {/* Snackbar */}
      {snackbar.show && (
        <div className="fixed bottom-4 right-4 z-50">
          <div className={`px-4 py-3 rounded-lg shadow-lg ${
            snackbar.type === 'success' ? 'bg-green-500 text-white' :
            snackbar.type === 'error' ? 'bg-red-500 text-white' :
            snackbar.type === 'warning' ? 'bg-yellow-500 text-white' :
            'bg-blue-500 text-white'
          }`}>
            {snackbar.message}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`${
        theme === 'dark' ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-500'
      } border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} mt-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm">
            <p>© 2025 {t('appTitle')}. {t('allRightsReserved')}.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <a href="#" className="hover:text-blue-500">{t('terms')}</a>
              <a href="#" className="hover:text-blue-500">{t('privacy')}</a>
              <a href="#" className="hover:text-blue-500">{t('help')}</a>
              <a href="#" className="hover:text-blue-500">{t('contactUs')}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
