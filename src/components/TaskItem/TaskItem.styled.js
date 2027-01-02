import { styled } from 'styled-components';

export const TaskThumb = styled.div`
  display: flex;
  min-width: 0;
  align-items: flex-start;
  gap: 10px;
  padding: 6px;
  border: 2px outset darkgrey;
  border-radius: 18px;
  background: rgba(202, 202, 202, 0.45);
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);

    b {
      color: ${({ $completed }) => ($completed ? '#475569' : 'midnightblue')};
    }
  }

  @media (max-width: 420px) {
    gap: 6px;
    padding: 8px;
  }
`;

export const TaskToggle = styled.label`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
`;

export const Text = styled.b`
  min-width: 0;
  text-align: initial;
  margin-top: 0;
  margin-bottom: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  text-decoration: ${({ $completed }) =>
    $completed ? 'line-through' : 'none'};

  && {
    color: ${({ $completed }) => ($completed ? '#475569' : '#000')};
  }
`;

export const DelButton = styled.button`
  font-size: 13px;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande',
    'Lucida Sans', Arial, sans-serif;
  align-self: flex-start;
  margin-left: auto;
  flex: 0 0 auto;
  padding: 2px 8px;
  color: white;
  background-color: black;
  border-radius: 13px;
  transition: transform 800ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: transparent;
    color: buttonborder;
    transform: scale(1.1);
  }
`;

export const Checkbox = styled.input`
  appearance: none;
  display: grid;
  place-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 18px;
  margin: 0;
  margin-left: 2px;
  border: 2px outset #64748b;
  border-radius: 10px;
  background-color: #bcc1c6;
  cursor: pointer;
  transition:
    background-color 120ms ease,
    border-color 120ms ease;

  &::after {
    content: '';
    width: 8px;
    height: 4px;
    border-bottom: 2px solid #bcc1c6;
    border-left: 2px solid #bcc1c6;
    transform: rotate(-45deg) scale(0);
    transition: transform 120ms ease;
  }

  &:checked {
    border-color: #475569;
    background-color: #475569;
  }

  &:checked::after {
    transform: rotate(-45deg) scale(1);
  }

  &:focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }
`;
