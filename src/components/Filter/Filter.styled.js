import styled from 'styled-components';

export const Search = styled.div`
  width: min(480px, 100%);
  margin: 0 auto 18px;

  input {
    box-sizing: border-box;
    width: 100%;
    min-height: 42px;
    padding: 9px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    background: #fff;
    color: var(--app-text);
    text-align: center;

    &::placeholder {
      color: #64748b;
      text-align: center;
    }
  }
`;
