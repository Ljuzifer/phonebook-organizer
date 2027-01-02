import { useEffect, useRef, useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { translate, useLanguage } from 'i18n';
import CalculatorPlayer from './CalculatorPlayer';
import { TasksGlobalStyle } from './Tasks.styled';
import {
  CalculatorBox,
  CalculatorButton,
  CalculatorDisplay,
  CalculatorGrid,
  CalculatorMessage,
  ClockAction,
  ClockDigit,
  ClockMessage,
  ClockPanel,
  ClockReadout,
  ClockSeparator,
  ClockSuffix,
  ClockToolbar,
  DateLine,
  Expression,
  MainValue,
  ModeTab,
  ModeTabs,
  PageHeader,
  PageSubtitle,
  PageTitle,
  Panel,
  PanelTitle,
  TimerFields,
  UtilityColumn,
  Weekday,
  WeekdayList,
  WorkArea,
} from './Calculator.styled';

const calculatorButtons = [
  { label: 'AC', action: 'clear', tone: 'utility' },
  { label: 'DEL', action: 'delete', tone: 'utility' },
  { label: '%', action: 'percent', tone: 'utility' },
  { label: '÷', action: 'operator', value: '/', tone: 'operator' },
  { label: '7', action: 'digit', value: '7' },
  { label: '8', action: 'digit', value: '8' },
  { label: '9', action: 'digit', value: '9' },
  { label: '×', action: 'operator', value: '*', tone: 'operator' },
  { label: '4', action: 'digit', value: '4' },
  { label: '5', action: 'digit', value: '5' },
  { label: '6', action: 'digit', value: '6' },
  { label: '−', action: 'operator', value: '-', tone: 'operator' },
  { label: '1', action: 'digit', value: '1' },
  { label: '2', action: 'digit', value: '2' },
  { label: '3', action: 'digit', value: '3' },
  { label: '+', action: 'operator', value: '+', tone: 'operator' },
  { label: '±', action: 'sign', tone: 'utility' },
  { label: '0', action: 'digit', value: '0', wide: true },
  { label: '.', action: 'decimal' },
  { label: '=', action: 'equals', tone: 'equals' },
];

const operatorLabels = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
};
const weekdayKeys = [
  'calculator.day.sun',
  'calculator.day.mon',
  'calculator.day.tue',
  'calculator.day.wed',
  'calculator.day.thu',
  'calculator.day.fri',
  'calculator.day.sat',
];

function formatNumber(value) {
  return String(Number(value.toPrecision(11)));
}

function performOperation(left, right, operator) {
  if (operator === '/' && right === 0) {
    return null;
  }

  const result = {
    '+': () => left + right,
    '-': () => left - right,
    '*': () => left * right,
    '/': () => left / right,
  }[operator]();

  return Number.isFinite(result) ? result : null;
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function makeClockTime(date, is24Hour) {
  const hour = date.getHours();
  const suffix = is24Hour ? '' : hour >= 12 ? 'PM' : 'AM';
  const displayHour = is24Hour ? hour : hour % 12 || 12;

  return {
    value: `${pad(displayHour)}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`,
    suffix,
  };
}

function formatStopwatch(milliseconds) {
  const centiseconds = Math.floor(milliseconds / 10);
  const minutes = Math.floor(centiseconds / 6000);
  const seconds = Math.floor(centiseconds / 100) % 60;
  const fraction = centiseconds % 100;
  return `${pad(minutes)}:${pad(seconds)}.${pad(fraction)}`;
}

function formatCountdown(milliseconds) {
  const secondsTotal = Math.ceil(milliseconds / 1000);
  return `${pad(Math.floor(secondsTotal / 60))}:${pad(secondsTotal % 60)}`;
}

function ClockDigits({ value, suffix = '' }) {
  return (
    <ClockReadout aria-label={`${value} ${suffix}`.trim()}>
      {value.split('').map((character, index) =>
        character === ':' || character === '.' ? (
          <ClockSeparator key={`${character}-${index}`}>{character}</ClockSeparator>
        ) : (
          <ClockDigit key={`${character}-${index}`}>{character}</ClockDigit>
        ),
      )}
      {suffix && <ClockSuffix>{suffix}</ClockSuffix>}
    </ClockReadout>
  );
}

export default function Calc() {
  const { language, t } = useLanguage();
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [awaitingOperand, setAwaitingOperand] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);
  const [calculatorMessage, setCalculatorMessage] = useState('');

  const [now, setNow] = useState(() => new Date());
  const [activeMode, setActiveMode] = useState('clock');
  const [is24Hour, setIs24Hour] = useState(true);

  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [stopwatchElapsed, setStopwatchElapsed] = useState(0);
  const stopwatchStartedAt = useRef(0);
  const stopwatchBase = useRef(0);

  const [timerMinutes, setTimerMinutes] = useState('5');
  const [timerSeconds, setTimerSeconds] = useState('0');
  const [timerRemaining, setTimerRemaining] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [timerHasRun, setTimerHasRun] = useState(false);
  const [clockMessage, setClockMessage] = useState('');
  const timerDeadline = useRef(0);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!stopwatchRunning) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setStopwatchElapsed(
        stopwatchBase.current + Date.now() - stopwatchStartedAt.current,
      );
    }, 35);
    return () => window.clearInterval(interval);
  }, [stopwatchRunning]);

  useEffect(() => {
    if (!timerRunning) {
      return undefined;
    }

    const tick = () => {
      const remaining = Math.max(0, timerDeadline.current - Date.now());
      setTimerRemaining(remaining);
      if (remaining === 0) {
        setTimerRunning(false);
        setTimerPaused(false);
        setClockMessage(translate('calculator.timeUp'));
      }
    };

    tick();
    const interval = window.setInterval(tick, 100);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const clearCalculator = () => {
    setDisplay('0');
    setExpression('');
    setStoredValue(null);
    setOperator(null);
    setAwaitingOperand(false);
    setJustCalculated(false);
    setCalculatorMessage('');
  };

  const enterDigit = digit => {
    const startNew = justCalculated || display === 'Error';
    const nextValue =
      startNew || awaitingOperand || display === '0'
        ? digit
        : display.length < 16
          ? `${display}${digit}`
          : display;

    if (startNew) {
      setStoredValue(null);
      setOperator(null);
      setExpression('');
    }
    setDisplay(nextValue);
    setAwaitingOperand(false);
    setJustCalculated(false);
    setCalculatorMessage('');
  };

  const enterDecimal = () => {
    const startNew = justCalculated || display === 'Error';
    if (startNew) {
      setDisplay('0.');
      setStoredValue(null);
      setOperator(null);
      setExpression('');
    } else if (awaitingOperand) {
      setDisplay('0.');
    } else if (!display.includes('.')) {
      setDisplay(`${display}.`);
    }

    setAwaitingOperand(false);
    setJustCalculated(false);
    setCalculatorMessage('');
  };

  const chooseOperator = nextOperator => {
    if (display === 'Error') {
      return;
    }

    const currentValue = Number(display);
    let nextStoredValue = currentValue;

    if (storedValue !== null && operator && !awaitingOperand) {
      nextStoredValue = performOperation(storedValue, currentValue, operator);
      if (nextStoredValue === null) {
        setDisplay('Error');
        setCalculatorMessage(t('calculator.divideByZero'));
        setStoredValue(null);
        setOperator(null);
        setAwaitingOperand(true);
        return;
      }
      setDisplay(formatNumber(nextStoredValue));
    }

    setStoredValue(nextStoredValue);
    setOperator(nextOperator);
    setExpression(`${formatNumber(nextStoredValue)} ${operatorLabels[nextOperator]}`);
    setAwaitingOperand(true);
    setJustCalculated(false);
    setCalculatorMessage('');
  };

  const calculate = () => {
    if (storedValue === null || !operator || awaitingOperand) {
      return;
    }

    const rightValue = Number(display);
    const result = performOperation(storedValue, rightValue, operator);
    if (result === null) {
      setDisplay('Error');
      setExpression(`${formatNumber(storedValue)} ${operatorLabels[operator]} ${display}`);
      setCalculatorMessage(t('calculator.divideByZero'));
    } else {
      setDisplay(formatNumber(result));
      setExpression(
        `${formatNumber(storedValue)} ${operatorLabels[operator]} ${display} =`,
      );
      setCalculatorMessage('');
    }
    setStoredValue(null);
    setOperator(null);
    setAwaitingOperand(true);
    setJustCalculated(true);
  };

  const deleteDigit = () => {
    if (display === 'Error' || awaitingOperand) {
      setDisplay('0');
      setAwaitingOperand(false);
    } else {
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
    }
    setJustCalculated(false);
    setCalculatorMessage('');
  };

  const toggleSign = () => {
    if (Number(display) !== 0 && display !== 'Error') {
      setDisplay(formatNumber(-Number(display)));
    }
    setJustCalculated(false);
  };

  const calculatePercent = () => {
    if (display !== 'Error') {
      setDisplay(formatNumber(Number(display) / 100));
      setAwaitingOperand(false);
      setJustCalculated(false);
    }
  };

  const handleCalculatorButton = button => {
    if (button.action === 'clear') clearCalculator();
    if (button.action === 'delete') deleteDigit();
    if (button.action === 'digit') enterDigit(button.value);
    if (button.action === 'decimal') enterDecimal();
    if (button.action === 'operator') chooseOperator(button.value);
    if (button.action === 'equals') calculate();
    if (button.action === 'sign') toggleSign();
    if (button.action === 'percent') calculatePercent();
  };

  const handleCalculatorKeyDown = event => {
    if (event.target.matches('input, select, textarea')) {
      return;
    }

    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      enterDigit(event.key);
    } else if (event.key === '.' || event.key === ',') {
      event.preventDefault();
      enterDecimal();
    } else if (['+', '-', '*', '/'].includes(event.key)) {
      event.preventDefault();
      chooseOperator(event.key);
    } else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      calculate();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      deleteDigit();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      clearCalculator();
    } else if (event.key === '%') {
      event.preventDefault();
      calculatePercent();
    }
  };

  const clockTime = makeClockTime(now, is24Hour);
  const selectedTimerDuration =
    (Math.min(99, Math.max(0, Number(timerMinutes) || 0)) * 60 +
      Math.min(59, Math.max(0, Number(timerSeconds) || 0))) *
    1000;
  const timerDisplay =
    timerHasRun || timerPaused || timerRunning
      ? timerRemaining
      : selectedTimerDuration;

  const updateTimerField = (setField, value) => {
    setField(value);
    setTimerRemaining(0);
    setTimerPaused(false);
    setTimerHasRun(false);
    setClockMessage('');
  };

  const startStopwatch = () => {
    stopwatchStartedAt.current = Date.now();
    setStopwatchRunning(true);
  };

  const pauseStopwatch = () => {
    const elapsed =
      stopwatchBase.current + Date.now() - stopwatchStartedAt.current;
    stopwatchBase.current = elapsed;
    setStopwatchElapsed(elapsed);
    setStopwatchRunning(false);
  };

  const resetStopwatch = () => {
    stopwatchBase.current = 0;
    setStopwatchElapsed(0);
    setStopwatchRunning(false);
  };

  const startTimer = () => {
    const duration = timerPaused ? timerRemaining : selectedTimerDuration;
    if (duration <= 0) {
      setClockMessage(t('calculator.setPositive'));
      return;
    }

    timerDeadline.current = Date.now() + duration;
    setTimerRemaining(duration);
    setTimerRunning(true);
    setTimerPaused(false);
    setTimerHasRun(true);
    setClockMessage('');
  };

  const pauseTimer = () => {
    const remaining = Math.max(0, timerDeadline.current - Date.now());
    setTimerRemaining(remaining);
    setTimerRunning(false);
    setTimerPaused(remaining > 0);
    if (remaining === 0) {
      setClockMessage(t('calculator.timeUp'));
    }
  };

  const resetTimer = () => {
    setTimerRemaining(0);
    setTimerRunning(false);
    setTimerPaused(false);
    setTimerHasRun(false);
    setClockMessage('');
  };

  return (
    <HelmetProvider>
      <CalculatorBox>
        <Helmet>
          <title>{t('calculator.title')}</title>
        </Helmet>

        <PageHeader>
          <PageTitle>{t('calculator.lab')}</PageTitle>
          <PageSubtitle>{t('calculator.subtitle')}</PageSubtitle>
        </PageHeader>

        <WorkArea>
          <Panel onKeyDown={handleCalculatorKeyDown}>
            <PanelTitle>{t('calculator.everyday')}</PanelTitle>
            <CalculatorDisplay aria-live="polite">
              <Expression>{expression || t('calculator.ready')}</Expression>
              <MainValue>
                {display === 'Error' ? t('calculator.error') : display}
              </MainValue>
            </CalculatorDisplay>
            <CalculatorMessage role="status">{calculatorMessage}</CalculatorMessage>
            <CalculatorGrid>
              {calculatorButtons.map(button => (
                <CalculatorButton
                  key={button.label}
                  type="button"
                  $tone={button.tone}
                  $wide={button.wide}
                  aria-label={
                    button.action === 'delete'
                      ? t('calculator.deleteDigit')
                      : button.action === 'equals'
                        ? t('calculator.calculate')
                        : button.label
                  }
                  onClick={() => handleCalculatorButton(button)}
                >
                  {button.label}
                </CalculatorButton>
              ))}
            </CalculatorGrid>
          </Panel>

          <UtilityColumn>
          <ClockPanel>
            <PanelTitle>{t('calculator.timeTools')}</PanelTitle>
            <ModeTabs role="tablist" aria-label={t('calculator.clockModes')}>
              {[
                { id: 'clock', labelKey: 'calculator.clock' },
                { id: 'stopwatch', labelKey: 'calculator.stopwatch' },
                { id: 'timer', labelKey: 'calculator.countdown' },
              ].map(mode => (
                <ModeTab
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={activeMode === mode.id}
                  $active={activeMode === mode.id}
                  onClick={() => {
                    setActiveMode(mode.id);
                    setClockMessage('');
                  }}
                >
                  {t(mode.labelKey)}
                </ModeTab>
              ))}
            </ModeTabs>

            <ClockDigits
              value={
                activeMode === 'clock'
                  ? clockTime.value
                  : activeMode === 'stopwatch'
                    ? formatStopwatch(stopwatchElapsed)
                    : formatCountdown(timerDisplay)
              }
              suffix={activeMode === 'clock' ? clockTime.suffix : ''}
            />

            {activeMode === 'clock' && (
              <>
                <DateLine>
                  {now.toLocaleDateString(language === 'uk' ? 'uk-UA' : 'en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </DateLine>
                <WeekdayList aria-label={t('calculator.weekdays')}>
                  {weekdayKeys.map((weekdayKey, index) => (
                    <Weekday key={weekdayKey} $active={now.getDay() === index}>
                      {t(weekdayKey)}
                    </Weekday>
                  ))}
                </WeekdayList>
                <ClockToolbar>
                  <ClockAction
                    type="button"
                    $secondary
                    onClick={() => setIs24Hour(value => !value)}
                  >
                    {t(is24Hour ? 'calculator.switch12' : 'calculator.switch24')}
                  </ClockAction>
                </ClockToolbar>
              </>
            )}

            {activeMode === 'stopwatch' && (
              <ClockToolbar>
                <ClockAction
                  type="button"
                  onClick={stopwatchRunning ? pauseStopwatch : startStopwatch}
                >
                  {t(stopwatchRunning ? 'calculator.pause' : 'calculator.start')}
                </ClockAction>
                <ClockAction type="button" $secondary onClick={resetStopwatch}>
                  {t('calculator.reset')}
                </ClockAction>
              </ClockToolbar>
            )}

            {activeMode === 'timer' && (
              <>
                <TimerFields>
                  <label>
                    {t('calculator.minutes')}
                    <input
                      type="number"
                      min="0"
                      max="99"
                      value={timerMinutes}
                      disabled={timerRunning}
                      onChange={event =>
                        updateTimerField(setTimerMinutes, event.target.value)
                      }
                    />
                  </label>
                  <label>
                    {t('calculator.seconds')}
                    <input
                      type="number"
                      min="0"
                      max="59"
                      value={timerSeconds}
                      disabled={timerRunning}
                      onChange={event =>
                        updateTimerField(setTimerSeconds, event.target.value)
                      }
                    />
                  </label>
                </TimerFields>
                <ClockToolbar>
                  <ClockAction
                    type="button"
                    onClick={timerRunning ? pauseTimer : startTimer}
                  >
                    {t(
                      timerRunning
                        ? 'calculator.pause'
                        : timerPaused
                          ? 'calculator.resume'
                          : 'calculator.start'
                    )}
                  </ClockAction>
                  <ClockAction type="button" $secondary onClick={resetTimer}>
                    {t('calculator.reset')}
                  </ClockAction>
                </ClockToolbar>
                <ClockMessage role="status">{clockMessage}</ClockMessage>
              </>
            )}
          </ClockPanel>
          <CalculatorPlayer />
          </UtilityColumn>
        </WorkArea>

        {/* Previous two-number calculator form kept here for reference:
        <form>
          <input type="number" placeholder="First number" />
          <input type="number" placeholder="Second number" />
          <button type="submit">Calculate</button>
        </form>
        */}
        <TasksGlobalStyle />
      </CalculatorBox>
    </HelmetProvider>
  );
}