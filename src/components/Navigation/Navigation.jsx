import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import { NavigationLink, NavThumb } from './Navigation.styled';

export default function Navigation() {
  const { isLoggedIn } = useAuth();
  const { t } = useLanguage();

  return (
    <NavThumb>
      <NavigationLink to="/">{t('nav.home')}</NavigationLink>
      {isLoggedIn && (
        <>
          <NavigationLink to="/contacts">{t('nav.contacts')}</NavigationLink>
          <NavigationLink to="/tasks">{t('nav.tasks')}</NavigationLink>
        </>
      )}
      <NavigationLink to="/calc">{t('nav.calculator')}</NavigationLink>
    </NavThumb>
  );
}
