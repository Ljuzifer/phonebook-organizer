import { useCallback, useEffect, useRef, useState } from 'react';

const WHISPER_SAMPLE_RATE = 16000;
const LANGUAGE_NAMES = {
  de: 'German',
  en: 'English',
  es: 'Spanish',
  it: 'Italian',
  ja: 'Japanese',
  pl: 'Polish',
  pt: 'Portuguese',
  ru: 'Russian',
  uk: 'Ukrainian',
};

export default function useWhisperTranscription(onTranscription) {
  const workerRef = useRef(null);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const isPressingRef = useRef(false);
  const onTranscriptionRef = useRef(onTranscription);
  const isMountedRef = useRef(true);
  const [isStarting, setIsStarting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    onTranscriptionRef.current = onTranscription;
  }, [onTranscription]);

  useEffect(() => {
    isMountedRef.current = true;
    const worker = new Worker(new URL('./whisper.worker.js', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;

    worker.onmessage = ({ data }) => {
      if (!isMountedRef.current) {
        return;
      }

      if (data.type === 'model-loading') {
        setStatus('Loading the Whisper model. Its first download may take a while...');
      } else if (data.type === 'download-progress') {
        setStatus(`Downloading Whisper model: ${Math.round(data.progress)}%`);
      } else if (data.type === 'transcribing') {
        const languageName = LANGUAGE_NAMES[data.language] || data.language;
        setStatus(`Detected ${languageName}. Transcribing on this device...`);
      } else if (data.type === 'transcription') {
        setIsTranscribing(false);
        const transcript = data.text.trim();

        if (!transcript) {
          setStatus('No speech detected. Nothing was added.');
          return;
        }

        setStatus('');
        onTranscriptionRef.current(transcript);
      } else if (data.type === 'error') {
        setIsTranscribing(false);
        setStatus(`Whisper could not transcribe the recording: ${data.message}`);
      }
    };

    worker.onerror = event => {
      if (!isMountedRef.current) {
        return;
      }

      setIsTranscribing(false);
      setStatus(`Whisper worker failed: ${event.message}`);
    };

    return () => {
      isMountedRef.current = false;
      isPressingRef.current = false;
      worker.terminate();
      workerRef.current = null;
      recorderRef.current?.stop();
      streamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const transcribeRecording = useCallback(async blob => {
    setIsTranscribing(true);
    setStatus('Preparing audio for transcription...');

    let audioContext;
    try {
      // Decode and resample the recording to Whisper's expected 16 kHz mono audio.
      audioContext = new AudioContext({ sampleRate: WHISPER_SAMPLE_RATE });
      const decoded = await audioContext.decodeAudioData(await blob.arrayBuffer());
      if (decoded.sampleRate !== WHISPER_SAMPLE_RATE) {
        throw new Error('This browser could not resample the recording to 16 kHz.');
      }
      const audio = new Float32Array(decoded.length);

      for (let channelIndex = 0; channelIndex < decoded.numberOfChannels; channelIndex += 1) {
        const channel = decoded.getChannelData(channelIndex);
        for (let sampleIndex = 0; sampleIndex < decoded.length; sampleIndex += 1) {
          audio[sampleIndex] += channel[sampleIndex] / decoded.numberOfChannels;
        }
      }

      if (!workerRef.current) {
        throw new Error('The transcription worker is not available. Reload the page and try again.');
      }

      // Transfer the audio buffer to the worker so inference does not block the page.
      workerRef.current.postMessage({ type: 'transcribe', audio }, [audio.buffer]);
    } catch (error) {
      if (isMountedRef.current) {
        setIsTranscribing(false);
        setStatus(`Could not process the recording: ${error.message}`);
      }
    } finally {
      if (audioContext && audioContext.state !== 'closed') {
        try {
          await audioContext.close();
        } catch (error) {
          if (isMountedRef.current) {
            setStatus(`Could not release audio resources: ${error.message}`);
          }
        }
      }
    }
  }, []);

  const startRecording = useCallback(async () => {
    if (isPressingRef.current || isTranscribing) {
      return;
    }

    isPressingRef.current = true;
    setIsStarting(true);
    setStatus('Requesting microphone access...');

    let stream;
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        throw new Error('Microphone recording is not supported in this browser.');
      }

      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Ignore a late permission response if the user released the button meanwhile.
      if (!isMountedRef.current || !isPressingRef.current) {
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        if (isMountedRef.current) {
          setIsStarting(false);
        }
        return;
      }

      const mimeTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const mimeType =
        typeof MediaRecorder.isTypeSupported === 'function' &&
        mimeTypes.find(type => MediaRecorder.isTypeSupported(type));
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      const chunks = [];
      let recordingFailed = false;

      recorder.ondataavailable = event => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        isPressingRef.current = false;
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        if (!isMountedRef.current) {
          return;
        }
        setIsRecording(false);

        if (recordingFailed) {
          return;
        }

        const recording = new Blob(chunks, { type: recorder.mimeType });
        if (!recording.size) {
          setStatus('No audio was recorded. Hold the button and try again.');
          return;
        }

        void transcribeRecording(recording);
      };

      recorder.onerror = () => {
        recordingFailed = true;
        isPressingRef.current = false;
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        if (isMountedRef.current) {
          setIsRecording(false);
          setStatus('Audio recording failed. Please try again.');
        }
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsStarting(false);
      setIsRecording(true);
      setStatus('Recording... release the button to transcribe and add the task.');
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      isPressingRef.current = false;
      if (!isMountedRef.current) {
        return;
      }
      setIsStarting(false);

      const message =
        error.name === 'NotAllowedError'
          ? 'Allow microphone access in your browser settings.'
          : error.message;
      setStatus(message);
    }
  }, [isTranscribing, transcribeRecording]);

  const stopRecording = useCallback(() => {
    if (!isPressingRef.current) {
      return;
    }

    isPressingRef.current = false;
    const recorder = recorderRef.current;
    if (recorder?.state === 'recording') {
      recorder.stop();
    } else {
      setIsStarting(false);
      setStatus('');
    }
  }, []);

  return {
    isStarting,
    isRecording,
    isTranscribing,
    status,
    startRecording,
    stopRecording,
  };
}
