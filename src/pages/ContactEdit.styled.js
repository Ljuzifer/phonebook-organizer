import { Form } from 'formik';
import { Link } from 'react-router-dom';
import { createGlobalStyle, styled } from 'styled-components';
import editImage from '../images/contact_edit.jpg';

export const ContactEditStyle = createGlobalStyle`
body{
    /* background-image: url('https://kartinki.pics/uploads/posts/2021-07/1625655312_1-kartinkin-com-p-biblioteka-art-art-krasivo-1.jpg'); */

    background-image: url(${editImage});
}
`;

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
      background: rgba(255, 255, 255, 0.85);
      color: var(--app-text);
      text-align: center;

      &:focus {
        border-color: var(--app-accent);
      }
    }
  }
`;

export const GoBackLink = styled(Link)`
  display: flex;
  box-sizing: border-box;
  width: min(780px, calc(100% - 32px));
  min-height: 52px;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  gap: 8px;
  color: midnightblue;
  margin: 18px auto;
  padding: 10px 16px;
  border: 4px outset #000;
  border-radius: 13px;
  background-color: rgba(119, 136, 153, 0.8);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12);
  font-size: clamp(15px, 3vw, 18px);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;

  &.active {
    color: midnightblue;
  }

  svg {
    width: 32px;
    height: 32px;
    flex: 0 0 auto;
  }

  &:hover {
    background-color: rgba(119, 136, 153, 0.2);
  }
  /* h3 {
    color: midnightblue;
    border: 4px outset midnightblue;
    background-color: lightgoldenrodyellow;
    max-width: max-content;
    border-radius: 8px;
    padding-left: 8px;
    padding-right: 8px;
    margin: auto;
    margin-bottom: 28px;
  } */
`;
