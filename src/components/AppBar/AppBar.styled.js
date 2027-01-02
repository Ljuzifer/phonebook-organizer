import { styled } from 'styled-components';

export const AppHeader = styled.header`
  display: flex;
  min-width: 0;
  gap: 16px;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border: 4px outset #000;
  border-radius: 13px;
  background-color: rgba(119, 136, 153, 0.8);
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.16);
  text-align: center;

  @media (max-width: 680px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 6px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;

  @media (max-width: 680px) {
    width: 100%;
    justify-content: space-between;
    gap: 8px;

    > div:first-child {
      flex: 1;
    }
  }

  @media (max-width: 420px) {
    gap: 4px;
  }
`;

export const LanguageControl = styled.div`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 5px;
`;

export const LanguageButton = styled.button`
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  place-items: center;
  padding: 2px;
  border: 1px solid #334155;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    #f8fafc 0%,
    #64748b 12%,
    #fff 25%,
    #475569 41%,
    #f1f5f9 58%,
    #64748b 74%,
    #fff 91%
  );
  box-shadow:
    ${({ $active }) =>
      $active ? '0 0 0 2px rgba(51, 65, 85, 0.35),' : ''}
    0 2px 4px rgba(15, 23, 42, 0.42),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;

  &:hover {
    transform: scale(1.04);
  }

  &:focus-visible {
    outline: 2px solid #1e293b;
    outline-offset: 2px;
  }

  @media (max-width: 680px) {
    width: 40px;
    height: 40px;
    flex-basis: 40px;
    padding: 3px;
  }
`;

export const LanguageFlag = styled.span`
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 0.5px solid rgba(15, 23, 42, 0.6);
  border-radius: 50%;
  background: ${({ $country }) =>
    $country === 'uk'
      ? 'linear-gradient(to bottom, #ffdf00 0 50%, #0057b7 50% 100%)'
      : `
          linear-gradient(to right, transparent 41%, #c8102e 41% 59%, transparent 59%),
          linear-gradient(to bottom, transparent 41%, #c8102e 41% 59%, transparent 59%),
          linear-gradient(to right, transparent 34%, #fff 34% 66%, transparent 66%),
          linear-gradient(to bottom, transparent 32%, #fff 32% 68%, transparent 68%),
          linear-gradient(32deg, transparent 40%, #fff 40% 46%, #c8102e 46% 54%, #fff 54% 60%, transparent 60%),
          linear-gradient(-32deg, transparent 40%, #fff 40% 46%, #c8102e 46% 54%, #fff 54% 60%, transparent 60%),
          linear-gradient(#012169, #012169)
        `};
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.65);

  &::after {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      linear-gradient(
        145deg,
        rgba(255, 255, 255, 0.82) 0%,
        rgba(255, 255, 255, 0.24) 24%,
        transparent 46%,
        rgba(0, 0, 0, 0.12) 76%,
        rgba(0, 0, 0, 0.3) 100%
      ),
      radial-gradient(
        ellipse at 50% -8%,
        rgba(255, 255, 255, 0.82),
        transparent 58%
      );
    content: '';
    pointer-events: none;
  }
`;
