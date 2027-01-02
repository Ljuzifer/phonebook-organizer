import { Helmet, HelmetProvider } from 'react-helmet-async';
import { LoginForm } from 'components/LoginForm/LoginForm';
import { LoginGlobalStyle } from './Login.styled';
import { Box } from 'components/GlobalStyle';
import { useLanguage } from 'i18n';

export default function Login() {
  const { t } = useLanguage();

  return (
    <HelmetProvider>
      <Box>
        <Helmet>
          <title>{t('auth.pageLogin')}</title>
        </Helmet>

        <h2>{t('auth.loginHeading')}</h2>
        <h5>{t('auth.loginIntro')}</h5>
        <LoginForm />

        <LoginGlobalStyle />
      </Box>
    </HelmetProvider>
  );
}
