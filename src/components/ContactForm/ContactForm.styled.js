import { Form } from 'formik';
import styled from 'styled-components';

export const FormThumb = styled(Form)`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: min(480px, 100%);
  margin: auto;
  padding: clamp(16px, 4vw, 24px);
  border: 2px outset #000;
  border-radius: 13px;
  background-color: var(--app-surface);
  margin-bottom: 24px;

  button {
    min-height: 42px;
    padding: 4px 8px;
    border: 2px outset #333;
    border-radius: 22px;
    background-color: var(--app-surface-muted);
    color: #1f2937;
    font-weight: bold;
    text-transform: uppercase;
    transition: background-color 180ms ease, color 180ms ease;

    &:hover:not(:disabled) {
      background-color: #1f2937;
      color: white;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  label {
    display: grid;
    gap: 7px;
    color: var(--app-text);
    font-style: oblique;
    font-weight: 500;

    b {
      font-size: 13px;
      font-style: normal;
      font-weight: 500;
      color: #b42318;
    }

    input {
      width: 100%;
      min-width: 0;
      padding: 2px 13px;
      border: 1px solid #64748b;
      border-radius: 13px;
      background-color: rgba(255, 255, 255, 0.85);
      color: var(--app-text);
      text-align: center;

      &:focus {
        border-color: var(--app-accent);
      }
    }
  }
`;
