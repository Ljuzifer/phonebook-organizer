import { styled } from 'styled-components';
import { Box } from 'components/GlobalStyle';

export const CalculatorBox = styled(Box)`
  box-sizing: border-box;
  width: min(1040px, calc(100% - 32px));
  padding: clamp(18px, 4vw, 36px);

  @media (max-width: 600px) {
    width: calc(100% - 20px);
    margin: 10px auto;
    padding: 16px;
  }
`;

export const PageHeader = styled.header`
  margin-bottom: 24px;
`;

export const PageTitle = styled.h1`
  && {
    max-width: max-content;
    margin: 0 auto 18px;
    padding: 4px 8px;
    border: 4px outset midnightblue;
    border-radius: 8px;
    background-color: lightgoldenrodyellow;
    color: midnightblue;
    font-size: clamp(24px, 4vw, 34px);
    letter-spacing: 0.03em;
  }
`;

export const PageSubtitle = styled.p`
  margin-top: 8px;
  color: var(--app-muted);
  font-size: 14px;
`;

export const WorkArea = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 18px;
  text-align: left;

  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const UtilityColumn = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 14px;
`;

export const Panel = styled.section`
  min-width: 0;
  padding: 20px;
  border: 2px outset darkgrey;
  border-radius: 18px;
  background: var(--app-surface);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.1);
`;

export const ClockPanel = styled(Panel)`
  flex-grow: 1;
  padding: 14px 18px;
  color: var(--app-text);
`;

export const PanelTitle = styled.h2`
  && {
    max-width: max-content;
    margin: 0 auto 16px;
    padding: 3px 8px;
    border: 3px outset midnightblue;
    border-radius: 8px;
    background-color: lightgoldenrodyellow;
    color: midnightblue;
    font-size: 16px;
    text-align: center;
  }
`;

export const CalculatorDisplay = styled.div`
  min-height: 92px;
  margin-bottom: 14px;
  padding: 12px 16px;
  overflow: hidden;
  border: 2px inset #64748b;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.78);
  color: #1e293b;
  text-align: right;
`;

export const Expression = styled.div`
  min-height: 20px;
  overflow: hidden;
  color: #526176;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const MainValue = styled.div`
  overflow: hidden;
  color: midnightblue;
  font-family: Consolas, 'Courier New', monospace;
  font-size: clamp(28px, 5vw, 40px);
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  text-shadow: 0 1px 1px rgba(15, 23, 42, 0.12);
  white-space: nowrap;
`;

export const CalculatorMessage = styled.p`
  min-height: 18px;
  margin: 0 0 8px;
  color: #b91c1c;
  font-size: 12px;
`;

export const CalculatorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`;

export const CalculatorButton = styled.button`
  grid-column: ${({ $wide }) => ($wide ? 'span 2' : 'span 1')};
  min-width: 0;
  height: 48px;
  border: 1px solid
    ${({ $tone }) => ($tone === 'operator' ? '#475569' : '#aeb6c2')};
  border-radius: 10px;
  background: ${({ $tone }) => {
    if ($tone === 'operator') return '#64748b';
    if ($tone === 'equals') return '#334155';
    if ($tone === 'utility') return '#d5d9df';
    return 'rgba(255, 255, 255, 0.9)';
  }};
  color: ${({ $tone }) => ($tone === 'operator' || $tone === 'equals' ? '#fff' : '#1e293b')};
  font-size: 17px;
  font-weight: 700;
  transition:
    transform 120ms ease,
    box-shadow 120ms ease,
    filter 120ms ease;

  &:hover,
  &:focus-visible {
    filter: brightness(1.04);
    box-shadow: 0 5px 14px rgba(15, 23, 42, 0.16);
    outline: none;
  }

  &:active {
    transform: translateY(1px) scale(0.98);
  }
`;

export const ModeTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 10px;
  padding: 4px;
  border: 1px solid #aeb6c2;
  border-radius: 10px;
  background: rgba(71, 85, 105, 0.18);
`;

export const ModeTab = styled.button`
  min-width: 0;
  padding: 8px 5px;
  border: 0;
  border-radius: 9px;
  background: ${({ $active }) => ($active ? '#475569' : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : '#334155')};
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease;

  &:hover,
  &:focus-visible {
    background: ${({ $active }) => ($active ? '#475569' : 'rgba(255,255,255,.55)')};
    color: #1f2937;
    outline: none;
  }
`;

export const ClockReadout = styled.div`
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 7px 8px;
  border: 2px inset #64748b;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: inset 0 1px 5px rgba(15, 23, 42, 0.12);
`;

export const ClockDigit = styled.span`
  display: inline-flex;
  min-width: 0.62em;
  align-items: center;
  justify-content: center;
  padding: 5px 3px;
  border: 1px solid #c2c8d0;
  border-radius: 5px;
  background: linear-gradient(180deg, #f7f7f7, #d9dde2);
  color: midnightblue;
  font-family: Consolas, 'Courier New', monospace;
  font-size: clamp(24px, 4vw, 34px);
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-shadow: 0 1px 1px rgba(15, 23, 42, 0.12);
`;

export const ClockSeparator = styled.span`
  padding: 0 1px;
  color: #475569;
  font-family: Consolas, 'Courier New', monospace;
  font-size: clamp(20px, 3.5vw, 28px);
  line-height: 1;
`;

export const ClockSuffix = styled.span`
  align-self: flex-end;
  padding: 0 0 6px 3px;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
`;

export const DateLine = styled.p`
  min-height: 19px;
  margin-top: 8px;
  color: var(--app-muted);
  font-size: 13px;
  text-align: center;
`;

export const WeekdayList = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 5px;
  margin-top: 8px;
`;

export const Weekday = styled.span`
  padding: 4px 2px;
  border-radius: 7px;
  background: ${({ $active }) => ($active ? 'rgba(71, 85, 105, 0.18)' : 'transparent')};
  color: ${({ $active }) => ($active ? '#1f2937' : '#64748b')};
  font-size: 10px;
  font-weight: 700;
  text-align: center;
  text-transform: uppercase;
`;

export const ClockToolbar = styled.div`
  display: flex;
  min-height: 32px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-top: 8px;
`;

export const ClockAction = styled.button`
  min-width: 94px;
  padding: 7px 12px;
  border: 2px outset #475569;
  border-radius: 10px;
  background: ${({ $secondary }) => ($secondary ? '#d5d9df' : '#64748b')};
  color: ${({ $secondary }) => ($secondary ? '#1f2937' : '#fff')};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: ${({ $secondary }) => ($secondary ? '#c3c9d1' : '#475569')};
    outline: 2px solid rgba(71, 85, 105, 0.3);
    outline-offset: 1px;
  }
`;

export const TimerFields = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 13px;

  label {
    display: grid;
    gap: 5px;
    color: var(--app-muted);
    font-size: 11px;
    text-align: center;
    text-transform: uppercase;
  }

  input {
    width: 76px;
    padding: 7px 8px;
    border: 1px solid #64748b;
    border-radius: 8px;
    background: #fff;
    color: var(--app-text);
    font: inherit;
    font-size: 14px;
    text-align: center;
  }
`;

export const ClockMessage = styled.p`
  min-height: 16px;
  margin-top: 8px;
  color: #475569;
  font-size: 12px;
  text-align: center;
`;

export const AudioPlayerPanel = styled(Panel)`
  flex-grow: 1;
  padding: 16px 18px;
  color: var(--app-text);
`;

export const PlayerHeader = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
`;

export const VinylRecord = styled.div`
  position: relative;
  display: grid;
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  place-items: center;
  border: 1px solid #64748b;
  border-radius: 50%;
  background: repeating-radial-gradient(
    circle,
    #122236 0,
    #122236 4px,
    #22364b 5px,
    #122236 6px
  );
  animation: ${({ $playing }) => ($playing ? 'record-spin 6s linear infinite' : 'none')};

  &::after {
    width: 13px;
    height: 13px;
    border: 2px solid #a7f3d0;
    border-radius: 50%;
    background: #0f766e;
    content: '';
  }

  @keyframes record-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const PlayerTrackInfo = styled.div`
  min-width: 0;
  flex: 1;
`;

export const PlayerEyebrow = styled.p`
  margin: 0 0 3px;
  color: #475569;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
`;

export const PlayerTrackName = styled.p`
  overflow: hidden;
  margin: 0;
  color: var(--app-text);
  font-size: 13px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const PlayerTrackNote = styled.p`
  margin: 3px 0 0;
  color: var(--app-muted);
  font-size: 10px;
`;

export const PlayerTimeline = styled.div`
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) 34px;
  align-items: center;
  gap: 8px;
  margin-top: 13px;
`;

export const PlayerTime = styled.span`
  color: var(--app-muted);
  font-family: Consolas, 'Courier New', monospace;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  text-align: center;
`;

export const PlayerRange = styled.input`
  width: 100%;
  height: 16px;
  margin: 0;
  accent-color: #475569;
  cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};
`;

export const PlayerControls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;

  @media (max-width: 480px) {
    flex-wrap: wrap;
  }
`;

export const PlayerTransport = styled.button`
  min-width: ${({ $primary }) => ($primary ? '62px' : '48px')};
  padding: 6px 9px;
  border: 2px outset #475569;
  border-radius: 10px;
  background: ${({ $primary }) => ($primary ? '#475569' : '#d5d9df')};
  color: ${({ $primary }) => ($primary ? '#fff' : '#1f2937')};
  font-size: 10px;
  font-weight: 700;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};

  &:hover:not(:disabled),
  &:focus-visible {
    background: ${({ $primary }) => ($primary ? '#1f2937' : '#c3c9d1')};
    outline: 2px solid rgba(71, 85, 105, 0.3);
    outline-offset: 1px;
  }
`;

export const PlayerVolume = styled.label`
  display: flex;
  min-width: 72px;
  align-items: center;
  gap: 5px;
  color: var(--app-muted);
  font-size: 10px;

  input {
    width: 56px;
    height: 14px;
    accent-color: #5eead4;
  }
`;

export const AudioFilePicker = styled.label`
  position: relative;
  display: inline-flex;
  min-height: 29px;
  align-items: center;
  padding: 0 9px;
  border: 2px outset #64748b;
  border-radius: 8px;
  background: #d5d9df;
  color: #1f2937;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;

  &:hover,
  &:focus-within {
    background: #c3c9d1;
    outline: 2px solid rgba(71, 85, 105, 0.3);
    outline-offset: 1px;
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;

export const PlayerStatus = styled.p`
  margin: 8px 0 0;
  color: #fca5a5;
  font-size: 10px;
`;
