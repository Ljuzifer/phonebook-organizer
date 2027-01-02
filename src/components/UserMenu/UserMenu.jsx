import { useDispatch } from 'react-redux';
import { logOut } from 'redux/auth/authOperations';
import { useAuth } from 'hooks';
import { useLanguage } from 'i18n';
import { Wrapper } from './UserMenu.styled';

export default function UserMenu() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <Wrapper>
      <img src={user.avatar} alt={t('user.avatarAlt')} />
      <p>{user.name ?? t('user.unnamed')}</p>
      <button type="button" onClick={() => dispatch(logOut())}>
        {t('nav.logout')}
      </button>
    </Wrapper>
  );
}
