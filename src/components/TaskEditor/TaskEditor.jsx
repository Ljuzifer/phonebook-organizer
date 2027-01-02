import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  EditForm,
  SpeechStatus,
  TaskActions,
  VoiceControls,
} from './TaskEditor.styled';
import { fetchAddTask } from 'redux/tasks/operations';
import { useLanguage } from 'i18n';

const speechLanguages = [
  { code: 'uk-UA', label: 'Українська' },
  { code: 'en-US', label: 'English' },
  { code: 'pl-PL', label: 'Polski' },
  { code: 'ru-RU', label: 'Русский' },
  { code: 'de-DE', label: 'Deutsch' },
  { code: 'fr-FR', label: 'Français' },
  { code: 'es-ES', label: 'Español' },
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'it-IT', label: 'Italiano' },
  { code: 'ja-JP', label: '日本語' },
  { code: 'zh-CN', label: '中文' },
  { code: 'ar-SA', label: 'العربية' },
  { code: 'tr-TR', label: 'Türkçe' },
  { code: 'hi-IN', label: 'हिन्दी' },
  { code: 'nl-NL', label: 'Nederlands' },
  { code: 'ko-KR', label: '한국어' },
  { code: 'cs-CZ', label: 'Čeština' },
  { code: 'ro-RO', label: 'Română' },
];

export default function TaskEditor() {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [speechMessage, setSpeechMessage] = useState('');
  const [language, setLanguage] = useState('uk-UA');
  const recognitionRef = useRef(null);
  const textAreaRef = useRef(null);
  const voiceTranscriptRef = useRef('');
  const submitVoiceOnEndRef = useRef(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (recognitionRef.current) {
      setSpeechMessage(t('tasks.stopBeforeAdd'));
      return;
    }

    const form = e.currentTarget;
    const text = form.elements.text.value;

    if (text.trim() !== '') {
      dispatch(fetchAddTask({ text }));
      form.reset();
      return;
    }
    alert(t('tasks.empty'));
  };

  // Web Speech API розпізнає мовлення; застосунок зберігає текст, не аудіо.
  const startVoiceInput = () => {
    if (recognitionRef.current) {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechMessage(
        t('tasks.speechUnsupported'),
      );
      return;
    }

    setSpeechMessage('');
    voiceTranscriptRef.current = '';
    submitVoiceOnEndRef.current = false;
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = true;
    recognition.interimResults = false;

    let recognitionFailed = false;

    recognition.onstart = () => {
      setIsListening(true);
      setSpeechMessage(
        t('tasks.listening', {
          language: speechLanguages.find(item => item.code === language)?.label,
        }),
      );
    };

    recognition.onresult = event => {
      const transcript = Array.from(event.results)
        .slice(event.resultIndex)
        .filter(result => result.isFinal)
        .map(result => result[0].transcript.trim())
        .filter(Boolean)
        .join(' ');

      if (!transcript || !textAreaRef.current) {
        return;
      }

      voiceTranscriptRef.current = [
        voiceTranscriptRef.current,
        transcript,
      ]
        .filter(Boolean)
        .join(' ');

      const textArea = textAreaRef.current;
      const separator =
        textArea.value && !/\s$/.test(textArea.value) ? ' ' : '';
      textArea.value = `${textArea.value}${separator}${transcript}`;
    };

    recognition.onerror = event => {
      if (event.error === 'aborted') {
        return;
      }

      recognitionFailed = true;
      submitVoiceOnEndRef.current = false;
      const messages = {
        'not-allowed': t('tasks.micPermission'),
        'service-not-allowed': t('tasks.speechBlocked'),
        'no-speech': t('tasks.noSpeech'),
        network: t('tasks.network'),
      };
      setSpeechMessage(
        messages[event.error] ||
          t('tasks.speechError', { error: event.error }),
      );
    };

    recognition.onend = () => {
      setIsListening(false);
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      const shouldSubmit = submitVoiceOnEndRef.current;
      submitVoiceOnEndRef.current = false;

      if (!shouldSubmit) {
        if (!recognitionFailed) {
          setSpeechMessage(t('tasks.speechStopped'));
        }
        return;
      }

      if (!voiceTranscriptRef.current.trim()) {
        setSpeechMessage(t('tasks.nothingAdded'));
        return;
      }

      // Чекаємо `onend`, щоб останні розпізнані слова потрапили в поле.
      setSpeechMessage('');
      textAreaRef.current?.form?.requestSubmit();
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setSpeechMessage(t('tasks.startSpeechError'));
    }
  };

  const finishVoiceInput = () => {
    if (!recognitionRef.current || submitVoiceOnEndRef.current) {
      return;
    }

    submitVoiceOnEndRef.current = true;
    recognitionRef.current.stop();
  };

  /*
   * Previous click-to-toggle handler kept for reference:
   * clicking once started listening and clicking again stopped it.
   *
   * const handleVoiceInput = () => {
   *   if (recognitionRef.current) {
   *     setSpeechMessage('Voice input stopped.');
   *     recognitionRef.current.stop();
   *     return;
   *   }
   *
   *   const SpeechRecognition =
   *     window.SpeechRecognition || window.webkitSpeechRecognition;
   *
   *   if (!SpeechRecognition) {
   *     setSpeechMessage(
   *       'Speech recognition is not supported in this browser. Try Chrome or Edge.',
   *     );
   *     return;
   *   }
   *
   *   setSpeechMessage('');
   *   const recognition = new SpeechRecognition();
   *   recognition.lang = 'uk-UA';
   *   recognition.continuous = true;
   *   recognition.interimResults = false;
   *
   *   recognition.onstart = () => {
   *     setIsListening(true);
   *     setSpeechMessage('Listening in Ukrainian...');
   *   };
   *
   *   recognition.onresult = event => {
   *     const transcript = Array.from(event.results)
   *       .slice(event.resultIndex)
   *       .filter(result => result.isFinal)
   *       .map(result => result[0].transcript.trim())
   *       .filter(Boolean)
   *       .join(' ');
   *
   *     if (!transcript || !textAreaRef.current) {
   *       return;
   *     }
   *
   *     const textArea = textAreaRef.current;
   *     const separator =
   *       textArea.value && !/\s$/.test(textArea.value) ? ' ' : '';
   *     textArea.value = `${textArea.value}${separator}${transcript}`;
   *   };
   *
   *   recognition.onerror = event => {
   *     if (event.error === 'aborted') {
   *       return;
   *     }
   *
   *     const messages = {
   *       'not-allowed': 'Allow microphone access in your browser settings.',
   *       'service-not-allowed': 'Speech recognition is blocked by the browser.',
   *       'no-speech': 'No speech detected. Try speaking again.',
   *       network: 'Speech recognition needs an internet connection.',
   *     };
   *     setSpeechMessage(
   *       messages[event.error] || `Speech recognition error: ${event.error}`,
   *     );
   *   };
   *
   *   recognition.onend = () => {
   *     setIsListening(false);
   *     if (recognitionRef.current === recognition) {
   *       recognitionRef.current = null;
   *     }
   *   };
   *
   *   recognitionRef.current = recognition;
   *   try {
   *     recognition.start();
   *   } catch {
   *     recognitionRef.current = null;
   *     setIsListening(false);
   *     setSpeechMessage('Could not start speech recognition. Try again.');
   *   }
   * };
   */

  useEffect(
    () => () => {
      recognitionRef.current?.abort();
    },
    [],
  );

  // Enter додає таск, а Shift+Enter переносить текст на новий рядок.
  const handleKeyDown = e => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) {
      return;
    }

    e.preventDefault();
    if (recognitionRef.current) {
      setSpeechMessage(t('tasks.releaseToFinish'));
      return;
    }

    e.currentTarget.form?.requestSubmit();
  };

  const handleVoiceKeyDown = e => {
    if (e.code !== 'Space' || e.repeat) {
      return;
    }

    e.preventDefault();
    startVoiceInput();
  };

  // Pointer events підтримують мишу й дотик; Space — утримання з клавіатури.
  const handleVoicePointerDown = e => {
    if (e.button !== 0) {
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    startVoiceInput();
  };

  return (
    <>
      <EditForm onSubmit={handleSubmit}>
        <textarea
          id="task"
          name="text"
          ref={textAreaRef}
          rows={2}
          placeholder={t('tasks.enterTask')}
          onKeyDown={handleKeyDown}
        />
        <TaskActions>
          <button type="submit" disabled={isListening}>
            {t('tasks.add')}
          </button>
          <VoiceControls>
            <button
              type="button"
              aria-label={t(
                isListening ? 'tasks.releaseToAdd' : 'tasks.holdToDictate'
              )}
              aria-pressed={isListening}
              onPointerDown={handleVoicePointerDown}
              onPointerUp={finishVoiceInput}
              onPointerCancel={finishVoiceInput}
              onKeyDown={handleVoiceKeyDown}
              onKeyUp={e => {
                if (e.code === 'Space') {
                  e.preventDefault();
                  finishVoiceInput();
                }
              }}
            >
              {t(isListening ? 'tasks.release' : 'tasks.voice')}
            </button>
            <select
              aria-label={t('tasks.speechLanguage')}
              value={language}
              onChange={e => setLanguage(e.target.value)}
              disabled={isListening}
            >
              {speechLanguages.map(({ code, label }) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </VoiceControls>
        </TaskActions>
      </EditForm>
      {speechMessage && (
        <SpeechStatus role="status" aria-live="polite">
          {speechMessage}
        </SpeechStatus>
      )}
    </>
  );
}
