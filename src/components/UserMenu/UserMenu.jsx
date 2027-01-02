import { useDispatch } from 'react-redux';
import { logOut } from 'redux/auth/authOperations';
import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import { AvatarFallback, ProfileLink, Wrapper } from './UserMenu.styled';

export default function UserMenu() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { t } = useLanguage();
  const name = user?.name?.trim() || t('user.unnamed');
  const initials = Array.from(name)[0]?.toLocaleUpperCase() || '?';

  return (
    <Wrapper>
      <ProfileLink
        to="/profile"
        aria-label={t('profile.open', { name })}
        title={t('profile.open', { name })}
      >
        {user?.avatar ? (
          <img src={user.avatar} alt="" aria-hidden="true" />
        ) : (
          <AvatarFallback aria-hidden="true">{initials}</AvatarFallback>
        )}
        <span>{name}</span>
      </ProfileLink>
      <button type="button" onClick={() => dispatch(logOut())}>
        {t('nav.logout')}
      </button>
    </Wrapper>
  );
}
