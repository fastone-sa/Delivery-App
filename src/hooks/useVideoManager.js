import { useState, useCallback, useEffect } from 'react';
import ApiService from '../services/apiService';

const useVideoManager = () => {
  const [videos, setVideos] = useState([]);
  const [klingJobs, setKlingJobs] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState(null);
  const [pollingIntervals, setPollingIntervals] = useState({});

  const generateVideoWithKling = useCallback(async (promptAr, promptEn, duration = 6, ratio = "9:16", watermark = false, model = 'kling') => {
    setGenerating(true);
    setError(null);

    try {
      if (!promptAr && !promptEn) {
        throw new Error('Please provide at least one prompt (Arabic or English)');
      }

      // Simulate different AI models
      let job;
      if (model === 'kling') {
        job = await ApiService.createVideo(promptAr, promptEn, duration, ratio, watermark);
      } else {
        // Simulate other AI models
        job = {
          jobId: `${model}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          status: 'processing',
          createdAt: new Date().toISOString(),
          promptAr: promptAr,
          promptEn: promptEn,
          duration: duration,
          ratio: ratio,
          watermark: watermark,
          estimatedTime: Math.floor(Math.random() * 60) + 30,
          model: model
        };
      }

      setKlingJobs(prev => [job, ...prev]);

      // Start polling for this job
      startPolling(job.jobId);

      return job;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setGenerating(false);
    }
  }, []);

  const startPolling = useCallback((jobId) => {
    // Clear any existing interval for this job
    if (pollingIntervals[jobId]) {
      clearInterval(pollingIntervals[jobId]);
    }

    const intervalId = setInterval(async () => {
      try {
        const status = await ApiService.checkVideoStatus(jobId);

        setKlingJobs(prev => prev.map(job =>
          job.jobId === jobId ? { ...job, ...status } : job
        ));

        // If completed, add to videos and stop polling
        if (status.status === 'completed' && status.videoUrl) {
          const job = klingJobs.find(j => j.jobId === jobId);
          if (job) {
            const video = {
              id: jobId,
              title: (job.promptAr || job.promptEn).substring(0, 30) + '...',
              url: status.videoUrl,
              status: 'draft',
              createdAt: new Date().toISOString(),
              platform: job.model || 'kling_ai',
              views: 0,
              earnings: 0,
              jobId: jobId,
              promptAr: job.promptAr,
              promptEn: job.promptEn,
              duration: job.duration,
              ratio: job.ratio,
              estimatedTime: job.estimatedTime,
              model: job.model
            };

            setVideos(prev => [video, ...prev]);
          }

          stopPolling(jobId);
        }

        // If failed, stop polling
        if (status.status === 'failed') {
          stopPolling(jobId);
        }
      } catch (err) {
        console.error('Error checking status:', err);
        // Continue polling even if there's an error
      }
    }, 5000);

    setPollingIntervals(prev => ({
      ...prev,
      [jobId]: intervalId
    }));
  }, [klingJobs, pollingIntervals]);

  const stopPolling = useCallback((jobId) => {
    if (pollingIntervals[jobId]) {
      clearInterval(pollingIntervals[jobId]);
      setPollingIntervals(prev => {
        const newIntervals = { ...prev };
        delete newIntervals[jobId];
        return newIntervals;
      });
    }
  }, [pollingIntervals]);

  const uploadToFirebase = useCallback(async (videoId) => {
    const video = videos.find(v => v.id === videoId);
    if (!video || !video.url) {
      throw new Error('Video not found or URL is missing');
    }

    try {
      const result = await ApiService.uploadToFirebase(video.url, videoId);

      setVideos(prev => prev.map(v =>
        v.id === videoId
          ? { ...v, firebaseUrl: result.firebaseUrl, uploadedAt: result.uploadedAt, fileSize: result.fileSize, uploadSpeed: result.uploadSpeed }
          : v
      ));

      return result;
    } catch (err) {
      throw err;
    }
  }, [videos]);

  const publishToPlatforms = useCallback(async (videoId, captionAr, captionEn, hashtags, affiliateLink, platforms) => {
    setPublishing(true);
    setError(null);

    try {
      const video = videos.find(v => v.id === videoId);
      if (!video || !video.firebaseUrl) {
        throw new Error('Video not uploaded to storage');
      }

      const result = await ApiService.publishToPlatforms(
        video.firebaseUrl,
        captionAr,
        captionEn,
        hashtags,
        affiliateLink,
        platforms
      );

      setVideos(prev => prev.map(v =>
        v.id === videoId
          ? {
              ...v,
              status: 'published',
              platforms: platforms,
              platformLinks: result.platformLinks,
              captionAr: captionAr,
              captionEn: captionEn,
              hashtags: hashtags,
              affiliateLink: affiliateLink,
              publishedAt: result.publishedAt
            }
          : v
      ));

      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setPublishing(false);
    }
  }, [videos]);

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      Object.values(pollingIntervals).forEach(intervalId => {
        clearInterval(intervalId);
      });
    };
  }, [pollingIntervals]);

  const checkVideoStatus = useCallback(async (jobId) => {
    try {
      const status = await ApiService.checkVideoStatus(jobId);

      setKlingJobs(prev => prev.map(job =>
        job.jobId === jobId ? { ...job, ...status } : job
      ));

      if (status.status === 'completed' && status.videoUrl) {
        const job = klingJobs.find(j => j.jobId === jobId);
        if (job) {
          const video = {
            id: jobId,
            title: (job.promptAr || job.promptEn).substring(0, 30) + '...',
            url: status.videoUrl,
            status: 'draft',
            createdAt: new Date().toISOString(),
            platform: job.model || 'kling_ai',
            views: 0,
            earnings: 0,
            jobId: jobId,
            promptAr: job.promptAr,
            promptEn: job.promptEn,
            duration: job.duration,
            ratio: job.ratio,
            estimatedTime: job.estimatedTime,
            model: job.model
          };

          setVideos(prev => {
            if (prev.some(v => v.id === video.id)) {
              return prev;
            }
            return [video, ...prev];
          });
        }
      }
      return status;
    } catch (err) {
      console.error('Error checking status:', err);
      throw err;
    }
  }, [klingJobs]);

  return {
    videos,
    klingJobs,
    generating,
    publishing,
    error,
    generateVideoWithKling,
    uploadToFirebase,
    publishToPlatforms,
    startPolling,
    stopPolling,
    checkVideoStatus
  };
};

export default useVideoManager;
