import { Helmet, HelmetProvider } from 'react-helmet-async';
import RegisterForm from 'components/RegisterForm/RegisterForm';
// import { RegisterForm } from 'components/RegisterForm/RegisterForm';
import { RegisterStyle } from './Register.styled';
import { Box } from 'components/GlobalStyle';
import { useLanguage } from 'i18n';

export default function Register() {
  const { t } = useLanguage();

  return (
    <HelmetProvider>
      <Box>
        <Helmet>
          <title>{t('auth.registerHeading')}</title>
        </Helmet>

        <RegisterForm />
        <RegisterStyle />
      </Box>
    </HelmetProvider>
  );
}
