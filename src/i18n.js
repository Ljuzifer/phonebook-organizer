import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

const translations = {
  uk: {
    'language.label': 'Мова',
    'language.uk': 'Українська',
    'language.en': 'Англійська',
    'nav.home': 'Головна',
    'nav.contacts': 'Контакти',
    'nav.tasks': 'Задачі',
    'nav.calculator': 'Калькулятор',
    'nav.register': 'Реєстрація',
    'nav.login': 'Увійти',
    'nav.logout': 'Вийти',
    'user.avatarAlt': 'Аватар користувача',
    'user.unnamed': 'Користувач без імені',
    'home.title': 'Органайзер',
    'home.eyebrow': 'ВАШ ОСОБИСТИЙ ПРОСТІР',
    'home.greeting': 'Вітаємо в органайзері',
    'home.greetingName': 'Привіт, {{name}}!',
    'home.headline': 'Усе важливе — в одному місці',
    'home.description':
      'Зберігайте контакти, плануйте справи й користуйтеся корисними інструментами у своєму особистому просторі.',
    'home.createAccount': 'Створити акаунт',
    'home.whatNext': 'Куди прямуємо?',
    'home.featuresTitle': 'Що тут можна робити?',
    'home.tasksTitle': 'Задачі',
    'home.tasksDescription': 'Записуйте плани, щоб важливе не загубилося.',
    'home.contactsTitle': 'Контакти',
    'home.contactsDescription':
      'Тримайте потрібні контакти завжди під рукою.',
    'home.toolsTitle': 'Інструменти',
    'home.toolsDescription':
      'Калькулятор, годинник і плеєр — в одному місці.',
    'home.openFeature': 'Відкрити: {{title}}',
    'home.guestNote':
      'Увійдіть або зареєструйтеся, щоб користуватися контактами й списком задач.',
    'contacts.pageTitle': 'Ваші контакти',
    'contacts.appTitle': 'Телефонна книга — органайзер',
    'contacts.heading': 'Контакти',
    'contacts.empty': 'Список контактів поки порожній.',
    'contacts.total': 'Усього контактів:',
    'contacts.shown': 'Показано контактів:',
    'contacts.search': 'Пошук...',
    'contacts.avatarAlt': 'Аватар контакту',
    'contacts.phone': 'Телефон:',
    'contacts.email': 'Електронна пошта:',
    'contacts.add': 'Додати контакт',
    'contacts.name': 'Ім’я',
    'contacts.enterName': 'Введіть ім’я',
    'contacts.enterPhone': 'Введіть номер телефону',
    'contacts.duplicate': '{{name}} уже є у списку контактів.',
    'contacts.deleted': 'Контакт видалено!',
    'contacts.added': 'Контакт додано!',
    'contacts.editTitle': 'Редагувати контакт',
    'contacts.editHeading': 'Редагування контакту',
    'contacts.back': 'Назад',
    'contacts.contactName': 'Ім’я контакту',
    'contacts.contactPhone': 'Телефон контакту',
    'contacts.confirmChanges': 'Зберегти зміни',
    'contacts.duplicateEdit':
      '{{name}} уже існує у списку. Виберіть інше ім’я.',
    'contacts.updated': 'Контакт {{name}} оновлено!',
    'tasks.pageTitle': 'Ваші задачі',
    'tasks.enterTask': 'Введіть задачу',
    'tasks.add': 'Додати задачу',
    'tasks.voice': 'Голос',
    'tasks.release': 'Відпустити',
    'tasks.holdToDictate': 'Утримуйте, щоб надиктувати задачу',
    'tasks.releaseToAdd': 'Відпустіть, щоб додати задачу',
    'tasks.speechLanguage': 'Мова розпізнавання мовлення',
    'tasks.delete': 'Видалити',
    'tasks.toggleComplete': 'Позначити задачу «{{task}}» як {{state}}',
    'tasks.complete': 'виконану',
    'tasks.incomplete': 'невиконану',
    'tasks.empty': 'Задачу не можна залишити порожньою. Введіть текст!',
    'tasks.stopBeforeAdd':
      'Завершіть голосове введення, перш ніж додавати задачу.',
    'tasks.speechUnsupported':
      'Цей браузер не підтримує розпізнавання мовлення. Спробуйте Chrome або Edge.',
    'tasks.listening': 'Слухаю: {{language}}...',
    'tasks.micPermission':
      'Дозвольте доступ до мікрофона в налаштуваннях браузера.',
    'tasks.speechBlocked': 'Браузер заблокував розпізнавання мовлення.',
    'tasks.noSpeech': 'Мовлення не розпізнано. Спробуйте ще раз.',
    'tasks.network': 'Для розпізнавання мовлення потрібне підключення до інтернету.',
    'tasks.speechError': 'Помилка розпізнавання мовлення: {{error}}',
    'tasks.speechStopped': 'Голосове введення зупинено.',
    'tasks.nothingAdded': 'Мовлення не розпізнано. Нічого не додано.',
    'tasks.startSpeechError':
      'Не вдалося почати розпізнавання мовлення. Спробуйте ще раз.',
    'tasks.releaseToFinish': 'Відпустіть кнопку, щоб завершити диктування.',
    'tasks.enterToAdd':
      'Enter додає задачу, а Shift+Enter переносить текст на новий рядок.',
    'tasks.added': 'Задачу додано!',
    'tasks.deleted': 'Задачу видалено!',
    'tasks.completedToast': 'Задачу виконано!',
    'tasks.incompleteToast': 'Задачу повернуто до невиконаних!',
    'common.success': 'У вас усе вийде!',
    'common.error': 'Сталася помилка.',
    'auth.pageLogin': 'Вхід',
    'auth.loginHeading': 'Вхід до акаунта',
    'auth.loginIntro': 'Раді вас бачити!',
    'auth.registerHeading': 'Створення акаунта',
    'auth.haveAccount': 'Вже маєте акаунт?',
    'auth.loginLink': 'Увійти',
    'auth.username': 'Ім’я користувача',
    'auth.enterName': 'Введіть ім’я',
    'auth.email': 'Електронна пошта',
    'auth.enterEmail': 'Введіть електронну пошту',
    'auth.password': 'Пароль',
    'auth.enterPassword': 'Введіть пароль',
    'auth.register': 'Зареєструватися',
    'auth.helloLogin': 'Привіт, {{name}}! Тепер увійдіть до акаунта.',
    'auth.hello': 'Вітаємо!',
    'auth.error': 'Помилка: {{error}}',
    'auth.loginWait':
      'Зачекайте, поки безкоштовний API прокинеться. Це може тривати кілька хвилин.',
    'validation.required': 'Обов’язкове поле',
    'validation.email': 'Введіть коректну електронну пошту',
    'validation.passwordMin': 'Пароль має містити щонайменше 8 символів',
    'validation.nameFormat': 'Неправильний формат імені',
    'notFound.title': 'Сторінку не знайдено',
    'notFound.message': 'Вибачте, такої сторінки не існує.',
    'calculator.title': 'Калькулятор',
    'calculator.lab': 'Калькулятор і час',
    'calculator.subtitle':
      'Швидкі обчислення, місцевий час і корисні таймери.',
    'calculator.everyday': 'Калькулятор',
    'calculator.ready': 'Готово',
    'calculator.error': 'Помилка',
    'calculator.calculate': 'Обчислити результат',
    'calculator.deleteDigit': 'Видалити останню цифру',
    'calculator.timeTools': 'Годинник і таймери',
    'calculator.clockModes': 'Режими годинника',
    'calculator.clock': 'Годинник',
    'calculator.stopwatch': 'Секундомір',
    'calculator.countdown': 'Таймер',
    'calculator.weekdays': 'Дні тижня',
    'calculator.switch12': 'Перемкнути на 12 год',
    'calculator.switch24': 'Перемкнути на 24 год',
    'calculator.start': 'Старт',
    'calculator.pause': 'Пауза',
    'calculator.resume': 'Продовжити',
    'calculator.reset': 'Скинути',
    'calculator.minutes': 'Хвилини',
    'calculator.seconds': 'Секунди',
    'calculator.divideByZero': 'На нуль ділити не можна.',
    'calculator.timeUp': 'Час вийшов!',
    'calculator.setPositive': 'Встановіть час більше нуля.',
    'calculator.day.sun': 'Нд',
    'calculator.day.mon': 'Пн',
    'calculator.day.tue': 'Вт',
    'calculator.day.wed': 'Ср',
    'calculator.day.thu': 'Чт',
    'calculator.day.fri': 'Пт',
    'calculator.day.sat': 'Сб',
    'player.ariaLabel': 'Локальний аудіоплеєр',
    'player.eyebrow': 'АУДІОПЛЕЄР',
    'player.chooseTracks': 'Виберіть аудіофайли',
    'player.localOnly': 'Файли залишаються на цьому пристрої',
    'player.trackCount': 'Трек {{current}} із {{total}}',
    'player.seek': 'Перемотування аудіо',
    'player.previous': 'Попередній трек',
    'player.play': 'Відтворити аудіо',
    'player.pause': 'Призупинити аудіо',
    'player.playShort': 'Пуск',
    'player.pauseShort': 'Пауза',
    'player.next': 'Наступний трек',
    'player.volume': 'Гучність',
    'player.prevShort': 'Назад',
    'player.nextShort': 'Далі',
    'player.addAudio': 'Додати аудіо',
    'player.audioOnly': 'Будь ласка, виберіть лише аудіофайли.',
    'player.playError': 'Не вдалося відтворити файл: {{message}}',
    'player.volumeShort': 'Гучн.',
  },
  en: {
    'language.label': 'Language',
    'language.uk': 'Ukrainian',
    'language.en': 'English',
    'nav.home': 'Home',
    'nav.contacts': 'Contacts',
    'nav.tasks': 'Tasks',
    'nav.calculator': 'Calculator',
    'nav.register': 'Register',
    'nav.login': 'Log in',
    'nav.logout': 'Log out',
    'user.avatarAlt': "User's avatar",
    'user.unnamed': 'Unnamed user',
    'home.title': 'Organizer',
    'home.eyebrow': 'YOUR PERSONAL SPACE',
    'home.greeting': 'Welcome to your organizer',
    'home.greetingName': 'Hello, {{name}}!',
    'home.headline': 'Everything important in one place',
    'home.description':
      'Keep contacts, plan your day, and use helpful tools in your personal space.',
    'home.createAccount': 'Create an account',
    'home.whatNext': 'Where would you like to go?',
    'home.featuresTitle': 'What can you do here?',
    'home.tasksTitle': 'Tasks',
    'home.tasksDescription': 'Write down plans so nothing important gets lost.',
    'home.contactsTitle': 'Contacts',
    'home.contactsDescription': 'Keep the people you need close at hand.',
    'home.toolsTitle': 'Tools',
    'home.toolsDescription': 'Calculator, clock, and player — all in one place.',
    'home.openFeature': 'Open: {{title}}',
    'home.guestNote':
      'Log in or register to use contacts and your task list.',
    'contacts.pageTitle': 'Your contacts',
    'contacts.appTitle': 'Phonebook Organizer',
    'contacts.heading': 'Contacts',
    'contacts.empty': 'Your contact list is empty for now.',
    'contacts.total': 'Total contacts:',
    'contacts.shown': 'Contacts shown:',
    'contacts.search': 'Search...',
    'contacts.avatarAlt': "Contact's avatar",
    'contacts.phone': 'Phone:',
    'contacts.email': 'Email:',
    'contacts.add': 'Add contact',
    'contacts.name': 'Name',
    'contacts.enterName': 'Enter a name',
    'contacts.enterPhone': 'Enter a phone number',
    'contacts.duplicate': '{{name}} is already in your contacts.',
    'contacts.deleted': 'Contact deleted!',
    'contacts.added': 'Contact added!',
    'contacts.editTitle': 'Edit contact',
    'contacts.editHeading': 'Edit contact',
    'contacts.back': 'Go back',
    'contacts.contactName': "Contact's name",
    'contacts.contactPhone': "Contact's phone",
    'contacts.confirmChanges': 'Save changes',
    'contacts.duplicateEdit':
      '{{name}} already exists in your contacts. Choose another name.',
    'contacts.updated': 'Contact {{name}} updated!',
    'tasks.pageTitle': 'Your tasks',
    'tasks.enterTask': 'Enter a task',
    'tasks.add': 'Add task',
    'tasks.voice': 'Voice',
    'tasks.release': 'Release',
    'tasks.holdToDictate': 'Hold to dictate a task',
    'tasks.releaseToAdd': 'Release to add task',
    'tasks.speechLanguage': 'Speech recognition language',
    'tasks.delete': 'Delete',
    'tasks.toggleComplete': 'Mark task "{{task}}" as {{state}}',
    'tasks.complete': 'complete',
    'tasks.incomplete': 'incomplete',
    'tasks.empty': 'Task cannot be empty. Enter some text!',
    'tasks.stopBeforeAdd': 'Stop voice input before adding the task.',
    'tasks.speechUnsupported':
      'Speech recognition is not supported in this browser. Try Chrome or Edge.',
    'tasks.listening': 'Listening in {{language}}...',
    'tasks.micPermission': 'Allow microphone access in your browser settings.',
    'tasks.speechBlocked': 'Speech recognition is blocked by the browser.',
    'tasks.noSpeech': 'No speech detected. Try speaking again.',
    'tasks.network': 'Speech recognition needs an internet connection.',
    'tasks.speechError': 'Speech recognition error: {{error}}',
    'tasks.speechStopped': 'Speech recognition stopped.',
    'tasks.nothingAdded': 'No speech detected. Nothing was added.',
    'tasks.startSpeechError':
      'Could not start speech recognition. Try again.',
    'tasks.releaseToFinish': 'Release the voice button to finish dictation.',
    'tasks.enterToAdd':
      'Enter adds a task; Shift+Enter starts a new line.',
    'tasks.added': 'Task added!',
    'tasks.deleted': 'Task deleted!',
    'tasks.completedToast': 'Task completed!',
    'tasks.incompleteToast': 'Task marked incomplete!',
    'common.success': "You've got this!",
    'common.error': 'Something went wrong.',
    'auth.pageLogin': 'Log in',
    'auth.loginHeading': 'Log in',
    'auth.loginIntro': "We're glad you're here!",
    'auth.registerHeading': 'Create an account',
    'auth.haveAccount': 'Already have an account?',
    'auth.loginLink': 'Log in',
    'auth.username': 'Username',
    'auth.enterName': 'Enter your name',
    'auth.email': 'Email',
    'auth.enterEmail': 'Enter your email',
    'auth.password': 'Password',
    'auth.enterPassword': 'Enter your password',
    'auth.register': 'Register',
    'auth.helloLogin': 'Hello, {{name}}! Please log in now.',
    'auth.hello': 'Welcome!',
    'auth.error': 'Error: {{error}}',
    'auth.loginWait':
      'Please wait for the free API to wake up. This may take a few minutes.',
    'validation.required': 'This field is required',
    'validation.email': 'Enter a valid email address',
    'validation.passwordMin': 'Password must be at least 8 characters',
    'validation.nameFormat': 'Invalid name format',
    'notFound.title': 'Page not found',
    'notFound.message': "Sorry, we couldn't find that page.",
    'calculator.title': 'Calculator',
    'calculator.lab': 'Calculator & Clock',
    'calculator.subtitle': 'Quick calculations, local time, and useful timers.',
    'calculator.everyday': 'Calculator',
    'calculator.ready': 'Ready',
    'calculator.error': 'Error',
    'calculator.calculate': 'Calculate result',
    'calculator.deleteDigit': 'Delete last digit',
    'calculator.timeTools': 'Clock & timers',
    'calculator.clockModes': 'Clock modes',
    'calculator.clock': 'Clock',
    'calculator.stopwatch': 'Stopwatch',
    'calculator.countdown': 'Countdown',
    'calculator.weekdays': 'Days of the week',
    'calculator.switch12': 'Switch to 12h',
    'calculator.switch24': 'Switch to 24h',
    'calculator.start': 'Start',
    'calculator.pause': 'Pause',
    'calculator.resume': 'Resume',
    'calculator.reset': 'Reset',
    'calculator.minutes': 'Minutes',
    'calculator.seconds': 'Seconds',
    'calculator.divideByZero': 'Cannot divide by zero.',
    'calculator.timeUp': "Time's up!",
    'calculator.setPositive': 'Set a time greater than zero.',
    'calculator.day.sun': 'Sun',
    'calculator.day.mon': 'Mon',
    'calculator.day.tue': 'Tue',
    'calculator.day.wed': 'Wed',
    'calculator.day.thu': 'Thu',
    'calculator.day.fri': 'Fri',
    'calculator.day.sat': 'Sat',
    'player.ariaLabel': 'Local audio player',
    'player.eyebrow': 'AUDIO PLAYER',
    'player.chooseTracks': 'Choose audio tracks',
    'player.localOnly': 'Your files stay on this device',
    'player.trackCount': 'Track {{current}} of {{total}}',
    'player.seek': 'Seek audio',
    'player.previous': 'Previous track',
    'player.play': 'Play audio',
    'player.pause': 'Pause audio',
    'player.playShort': 'Play',
    'player.pauseShort': 'Pause',
    'player.next': 'Next track',
    'player.volume': 'Volume',
    'player.prevShort': 'Prev',
    'player.nextShort': 'Next',
    'player.addAudio': 'Add audio',
    'player.audioOnly': 'Please select audio files only.',
    'player.playError': 'Unable to play this file: {{message}}',
    'player.volumeShort': 'Vol',
  },
};

const languageStorageKey = 'phonebook-organizer-language';
const LanguageContext = createContext(null);

export function getLanguage() {
  if (typeof window === 'undefined') {
    return 'uk';
  }

  return window.localStorage.getItem(languageStorageKey) === 'en' ? 'en' : 'uk';
}

export function translate(key, values = {}, language = getLanguage()) {
  const template = translations[language][key] ?? translations.en[key] ?? key;
  return template.replace(/\{\{(\w+)\}\}/g, (_, name) =>
    String(values[name] ?? '')
  );
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getLanguage);

  useEffect(() => {
    document.documentElement.lang = language === 'uk' ? 'uk' : 'en';
  }, [language]);

  const setLanguage = nextLanguage => {
    if (nextLanguage !== 'uk' && nextLanguage !== 'en') {
      throw new Error(`Unsupported language: ${nextLanguage}`);
    }

    // Keep the selected language after a page reload.
    window.localStorage.setItem(languageStorageKey, nextLanguage);
    setLanguageState(nextLanguage);
  };

  const t = useCallback(
    (key, values) => translate(key, values, language),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider.');
  }

  return context;
}
