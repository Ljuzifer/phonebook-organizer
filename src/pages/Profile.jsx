import { Helmet, HelmetProvider } from 'react-helmet-async';
import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import { Box } from 'components/GlobalStyle';
import {
  ProfileAvatar,
  ProfileAvatarFallback,
  ProfileCard,
  ProfileField,
  ProfileFields,
  ProfileLabel,
  ProfileValue,
} from './Profile.styled';

export default function Profile() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const name = user?.name?.trim() || t('user.unnamed');
  const initials = Array.from(name)[0]?.toLocaleUpperCase() || '?';

  return (
    <HelmetProvider>
      <Box>
        <Helmet>
          <title>{t('profile.title')}</title>
        </Helmet>

        <h1>{t('profile.title')}</h1>
        <ProfileCard>
          {user?.avatar ? (
            <ProfileAvatar src={user.avatar} alt={t('profile.avatarAlt')} />
          ) : (
            <ProfileAvatarFallback
              role="img"
              aria-label={t('profile.avatarAlt')}
            >
              {initials}
            </ProfileAvatarFallback>
          )}
          <ProfileFields>
            <ProfileField>
              <ProfileLabel>{t('profile.name')}</ProfileLabel>
              <ProfileValue>{name}</ProfileValue>
            </ProfileField>
            <ProfileField>
              <ProfileLabel>{t('profile.email')}</ProfileLabel>
              <ProfileValue>
                {user?.email || t('profile.notProvided')}
              </ProfileValue>
            </ProfileField>
          </ProfileFields>
        </ProfileCard>
      </Box>
    </HelmetProvider>
  );
}
