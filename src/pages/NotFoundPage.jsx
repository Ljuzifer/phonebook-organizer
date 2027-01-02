import { Box } from 'components/GlobalStyle';
import { Helmet } from 'react-helmet';
import { NotFoundGlobalStyle } from './NotFoundPage.styled';
import { useLanguage } from 'i18n';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main>
      <Helmet title={t('notFound.title')} />
      <Box>
        <h1 style={{ fontSize: 120 }}>404</h1>
        <b style={{ fontSize: 28 }}>{t('notFound.message')}</b>
      </Box>
      <NotFoundGlobalStyle />
    </main>
  );
}
