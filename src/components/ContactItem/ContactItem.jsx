import { useState } from 'react';
import { HiMicrophone } from 'react-icons/hi';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
// import { Link } from 'react-router-dom';
import { fetchDeleteContact } from 'redux/contacts/operations';
import {
  Avatar,
  AvatarInitials,
  DelBtnItem,
  ListItem,
  ListItemLink,
} from './ContactItem.styled';
import { useLanguage } from 'i18n';
// import { deleteContact } from 'redux/contactsSlice';
// import { deleteContact } from 'redux/actions';

export default function ContactItem({ contact }) {
  // const contacts = useSelector(getContacts);
  const { _id, name, phone, email, avatarURL } = contact;
  const dispatch = useDispatch();
  const location = useLocation();
  const { t } = useLanguage();
  const [avatarFailed, setAvatarFailed] = useState(false);
  const avatarSeed = _id || name || '';
  const avatarHue = Array.from(avatarSeed).reduce(
    (hash, character) => (hash * 31 + character.codePointAt(0)) % 360,
    0
  );
  const initials =
    name
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => Array.from(part)[0].toLocaleUpperCase())
      .join('') || '?';
  const secureAvatarUrl = avatarURL?.replace(
    /^(?:http:)?\/\/(www\.)?gravatar\.com\//i,
    'https://$1gravatar.com/'
  );

  const onContactDelete = () => dispatch(fetchDeleteContact(_id));

  return (
    <ListItem>
      <ListItemLink to={`/contacts/${_id}`} state={{ from: location }}>
        <Avatar
          role="img"
          aria-label={t('contacts.avatarAlt')}
          $hue={avatarHue}
        >
          {secureAvatarUrl && !avatarFailed ? (
            <img
              src={secureAvatarUrl}
              alt=""
              aria-hidden="true"
              onError={() => setAvatarFailed(true)}
            />
          ) : (
            <AvatarInitials aria-hidden="true">{initials}</AvatarInitials>
          )}
        </Avatar>
        <HiMicrophone size={22} />
        <div>
          <span>{name}</span>
          {phone && (
            <p>
              {t('contacts.phone')} <b>{phone}</b>
            </p>
          )}
          {email && (
            <p>
              {t('contacts.email')} <b>{email}</b>
            </p>
          )}
        </div>
      </ListItemLink>
      <DelBtnItem type="button" onClick={onContactDelete}>
        {t('tasks.delete')}
      </DelBtnItem>
    </ListItem>
  );
}
