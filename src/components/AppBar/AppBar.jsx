import Navigation from 'components/Navigation/Navigation';
import UserMenu from 'components/UserMenu/UserMenu';
import AuthNav from 'components/AuthNav/AuthNav';
import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import {
  AppHeader,
  HeaderActions,
  LanguageButton,
  LanguageControl,
  LanguageFlag,
} from './AppBar.styled';

export default function AppBar() {
  const { isLoggedIn } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <AppHeader>
      <Navigation />
      <HeaderActions>
        {isLoggedIn ? <UserMenu /> : <AuthNav />}
        <LanguageControl role="group" aria-label={t('language.label')}>
          <LanguageButton
            type="button"
            aria-label={t('language.uk')}
            title={t('language.uk')}
            aria-pressed={language === 'uk'}
            $active={language === 'uk'}
            onClick={() => setLanguage('uk')}
          >
            <LanguageFlag $country="uk" aria-hidden="true" />
          </LanguageButton>
          <LanguageButton
            type="button"
            aria-label={t('language.en')}
            title={t('language.en')}
            aria-pressed={language === 'en'}
            $active={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            <LanguageFlag $country="en" aria-hidden="true" />
          </LanguageButton>
        </LanguageControl>
      </HeaderActions>
    </AppHeader>
  );
}
