import { AuthBox, AuthLink } from './AuthNav.styled';
import { useLanguage } from 'i18n';

export default function AuthNav() {
  const { t } = useLanguage();

  return (
    <AuthBox>
      <AuthLink to="/register">{t('nav.register')}</AuthLink>
      <AuthLink to="/login">{t('nav.login')}</AuthLink>
    </AuthBox>
  );
}
