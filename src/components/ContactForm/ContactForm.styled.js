import { Form } from 'formik';
import styled from 'styled-components';

export const FormThumb = styled(Form)`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: min(480px, 100%);
  margin: auto;
  padding: clamp(16px, 4vw, 24px);
  border: 2px outset darkgrey;
  border-radius: 13px;
  background-color: var(--app-surface);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.16);
  margin-bottom: 24px;

  button {
    box-sizing: border-box;
    height: 33px;
    min-height: 33px;
    padding: 4px 8px;
    border: 2px outset #333;
    border-radius: 9px;
    background-color: #475569;
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: background-color 180ms ease, transform 180ms ease,
      box-shadow 180ms ease;

    &:hover:not(:disabled) {
      background-color: #1f2937;
      transform: translateY(-1px);
      box-shadow: 0 4px 10px rgba(15, 23, 42, 0.2);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  label {
    display: grid;
    gap: 5px;
    color: var(--app-text);
    font-size: 13px;
    font-style: normal;
    font-weight: 600;
    text-align: left;

    b {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      color: #b42318;
    }

    input {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      height: 33px;
      min-height: 33px;
      padding: 4px 10px;
      border: 1px solid #64748b;
      border-radius: 9px;
      background-color: rgba(255, 255, 255, 0.85);
      color: var(--app-text);
      font-size: 14px;
      font-style: normal;
      text-align: left;
      transition: border-color 180ms ease, box-shadow 180ms ease;

      &:focus {
        border-color: var(--app-accent);
        box-shadow: 0 0 0 3px rgba(71, 85, 105, 0.16);
      }

      &::placeholder {
        color: #64748b;
        font-size: 12px;
        font-style: normal;
        opacity: 1;
      }
    }
  }
`;
