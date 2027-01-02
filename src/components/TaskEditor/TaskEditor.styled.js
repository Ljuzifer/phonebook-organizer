import { styled } from 'styled-components';

export const TaskActions = styled.div`
  display: flex;
  flex: 0 0 188px;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  > button[type='submit'] {
    width: 100%;
  }
`;

export const VoiceControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  button[type='button'] {
    flex: 0 0 68px;
    width: 68px;
    height: 24px;
    padding: 2px 6px;
    font-size: 10px;
  }

  select {
    flex: 1;
    min-width: 0;
    height: 25px;
    padding: 0 8px;
    border: 1px solid #64748b;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.9);
    color: #1f2937;
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;
    transition:
      border-color 150ms ease,
      box-shadow 150ms ease;

    &:hover {
      border-color: #1f2937;
    }

    &:focus-visible {
      outline: none;
      border-color: #1f2937;
      box-shadow: 0 0 0 2px rgba(71, 85, 105, 0.3);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.65;
    }
  }
`;

export const EditForm = styled.form`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: auto;
  padding: clamp(14px, 3vw, 20px);
  border: 2px outset #000;
  border-radius: 13px;
  background-color: var(--app-surface);
  margin-bottom: 24px;

  button {
    border: 2px outset #333;
    border-radius: 13px;
    background-color: var(--app-surface-muted);
    color: #1f2937;
    font-weight: bold;
    text-transform: uppercase;
    transition: background-color 180ms ease, color 180ms ease;

    &:hover:not(:disabled) {
      background-color: #1f2937;
      color: white;
    }
  }

  button[aria-pressed='true'] {
    background-color: #475569;
    color: white;
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  button[type='button'] {
    touch-action: none;
    user-select: none;
  }

  button[type='submit'] {
    width: 100%;
    height: 33px;
  }

  textarea {
    flex: 1;
    width: auto;
    min-width: 0;
    box-sizing: border-box;
    min-height: calc(33px + 8px + 25px);
    padding: 8px 13px;
    border: 1px solid #64748b;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.9);
    color: var(--app-text);
    resize: vertical;
    font: inherit;

    &:focus {
      border-color: #334155;
    }
  }

  @media (max-width: 640px) {
    flex-wrap: wrap;

    textarea {
      flex-basis: 100%;
    }

    ${TaskActions} {
      flex: 1 1 100%;
    }
  }
`;

export const SpeechStatus = styled.p`
  margin: -18px 0 20px;
  color: #475569;
  font-size: 14px;
  text-align: left;
`;
