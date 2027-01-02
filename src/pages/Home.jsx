import { Helmet, HelmetProvider } from 'react-helmet-async';
import { FiArrowUpRight, FiCheckSquare, FiGrid, FiUsers } from 'react-icons/fi';
import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import { HomeGlobalStyle } from './Home.styled';
import {
  FeatureCard,
  FeatureDescription,
  FeatureGrid,
  FeatureIcon,
  FeatureLink,
  FeatureTitle,
  Greeting,
  Hero,
  HeroActions,
  HeroEyebrow,
  HeroText,
  HeroTitle,
  HomeBox,
  HomeButton,
  HomeButtonLink,
  Intro,
} from './Home.styled';

const features = [
  {
    titleKey: 'home.tasksTitle',
    descriptionKey: 'home.tasksDescription',
    path: '/tasks',
    Icon: FiCheckSquare,
  },
  {
    titleKey: 'home.contactsTitle',
    descriptionKey: 'home.contactsDescription',
    path: '/contacts',
    Icon: FiUsers,
  },
  {
    titleKey: 'home.toolsTitle',
    descriptionKey: 'home.toolsDescription',
    path: '/calc',
    Icon: FiGrid,
  },
];

export default function Home() {
  const { isLoggedIn, user } = useAuth();
  const { t } = useLanguage();
  const displayName = user?.name?.trim();

  return (
    <HelmetProvider>
      <Helmet>
        <title>{t('home.title')}</title>
      </Helmet>

      <HomeBox>
        <Hero>
          <HeroEyebrow>{t('home.eyebrow')}</HeroEyebrow>
          <Greeting>
            {isLoggedIn && displayName
              ? t('home.greetingName', { name: displayName })
              : t('home.greeting')}
          </Greeting>
          <HeroTitle>{t('home.headline')}</HeroTitle>
          <HeroText>{t('home.description')}</HeroText>

          {!isLoggedIn && (
            <HeroActions>
              <HomeButtonLink to="/register">{t('home.createAccount')}</HomeButtonLink>
              <HomeButton to="/login">{t('nav.login')}</HomeButton>
            </HeroActions>
          )}
        </Hero>

        <Intro>
          <h2>{t(isLoggedIn ? 'home.whatNext' : 'home.featuresTitle')}</h2>
        </Intro>

        <FeatureGrid>
          {features.map(({ titleKey, descriptionKey, path, Icon }) => {
            const canOpen = isLoggedIn || path === '/calc';
            const Card = canOpen ? FeatureLink : FeatureCard;
            const title = t(titleKey);

            return (
              <Card
                key={path}
                {...(canOpen ? { to: path } : {})}
                aria-label={canOpen ? t('home.openFeature', { title }) : undefined}
              >
                <FeatureIcon aria-hidden="true">
                  <Icon />
                </FeatureIcon>
                <FeatureTitle>{title}</FeatureTitle>
                <FeatureDescription>{t(descriptionKey)}</FeatureDescription>
                {canOpen && <FiArrowUpRight aria-hidden="true" />}
              </Card>
            );
          })}
        </FeatureGrid>

        {!isLoggedIn && (
          <p>
            {t('home.guestNote')}
          </p>
        )}
        <HomeGlobalStyle />
      </HomeBox>

      {/*
        Попередній варіант головної залишено для довідки:
        <h1>WELCOME !!!</h1>
        <b>It's your</b>
        <h2>Phonebook Organizer</h2>
        <GiOldMicrophone />
      */}
    </HelmetProvider>
  );
}
