import { styled } from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;

  button {
    display: inline-flex;
    min-height: 40px;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    line-height: 1;
    padding: 4px 8px;
    border: 2px outset #000;
    border-radius: 22px;
    text-transform: uppercase;
    background-color: var(--app-surface-muted);
    color: #1f2937;
    transition:
      transform 180ms ease,
      background-color 180ms ease,
      color 180ms ease;

    &:hover {
      background-color: #1f2937;
      color: white;
      transform: scale(1.04);
    }
  }

  p {
    font-weight: 700;
    overflow-wrap: anywhere;
  }

  img {
    width: 24px;
    height: 24px;
    object-fit: cover;
    border-radius: 50%;
  }

  @media (max-width: 680px) {
    justify-content: flex-start;
    gap: 6px;

    p {
      max-width: 100px;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    button {
      min-height: 34px;
      padding: 3px 7px;
      font-size: 11px;
    }
  }

  @media (max-width: 420px) {
    gap: 4px;

    img {
      width: 21px;
      height: 21px;
    }

    p {
      max-width: 76px;
      font-size: 12px;
    }

    button {
      min-height: 32px;
      padding: 3px 6px;
      font-size: 10px;
    }
  }
`;
