import { useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { fetchAddTask } from 'redux/tasks/operations';
import { EditForm, SpeechStatus } from './TaskEditor.styled';
import useWhisperTranscription from './useWhisperTranscription';

export default function WhisperTaskEditor() {
  const dispatch = useDispatch();
  const textAreaRef = useRef(null);
  const voiceSubmissionRef = useRef(false);

  const addTranscript = useCallback(transcript => {
    const textArea = textAreaRef.current;
    if (!textArea) {
      return;
    }

    const form = textArea.form;
    if (!form) {
      return;
    }

    const separator = textArea.value && !/\s$/.test(textArea.value) ? ' ' : '';
    textArea.value = `${textArea.value}${separator}${transcript}`;
    voiceSubmissionRef.current = true;
    form.requestSubmit();
  }, []);

  const {
    isStarting,
    isRecording,
    isTranscribing,
    status,
    startRecording,
    stopRecording,
  } = useWhisperTranscription(addTranscript);
  const isVoiceBusy = isStarting || isRecording || isTranscribing;

  const handleSubmit = event => {
    event.preventDefault();
    const isVoiceSubmission = voiceSubmissionRef.current;
    voiceSubmissionRef.current = false;
    if (isVoiceBusy && !isVoiceSubmission) {
      return;
    }

    const form = event.currentTarget;
    const text = form.elements.text.value;

    if (text.trim()) {
      dispatch(fetchAddTask({ text }));
      form.reset();
      return;
    }

    alert('Task cannot be empty. Enter some text!');
  };

  // Enter adds a task; Shift+Enter keeps the existing multiline input behavior.
  const handleTextKeyDown = event => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) {
      return;
    }

    event.preventDefault();
    if (isVoiceBusy) {
      return;
    }
    event.currentTarget.form?.requestSubmit();
  };

  const handleVoicePointerDown = event => {
    if (event.button !== 0 || isTranscribing) {
      return;
    }

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    void startRecording();
  };

  const handleVoiceKeyDown = event => {
    if (event.code !== 'Space' || event.repeat || isTranscribing) {
      return;
    }

    event.preventDefault();
    void startRecording();
  };

  return (
    <>
      <EditForm onSubmit={handleSubmit}>
        <textarea
          id="task"
          name="text"
          ref={textAreaRef}
          rows={2}
          placeholder="Enter your task"
          onKeyDown={handleTextKeyDown}
        />
        <button
          type="button"
          aria-label="Hold to record a task"
          aria-pressed={isRecording}
          disabled={isTranscribing}
          onPointerDown={handleVoicePointerDown}
          onPointerUp={stopRecording}
          onPointerCancel={stopRecording}
          onKeyDown={handleVoiceKeyDown}
          onKeyUp={event => {
            if (event.code === 'Space') {
              event.preventDefault();
              stopRecording();
            }
          }}
        >
          {isRecording
            ? 'Release to add'
            : isStarting
              ? 'Starting...'
              : isTranscribing
                ? 'Transcribing...'
                : 'Hold to talk'}
        </button>
        <button type="submit" disabled={isVoiceBusy}>
          Add task
        </button>
      </EditForm>
      {status && (
        <SpeechStatus role="status" aria-live="polite">
          {status}
        </SpeechStatus>
      )}
    </>
  );
}
