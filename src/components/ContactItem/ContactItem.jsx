import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
// import { Link } from 'react-router-dom';
import {
  fetchDeleteContact,
  fetchUpdateContactNote,
} from 'redux/contacts/operations';
import {
  Avatar,
  AvatarInitials,
  ContactDetail,
  ContactDetails,
  ContactContent,
  ContactName,
  ContactNoteEditor,
  ContactNoteField,
  ContactSummary,
  DelBtnItem,
  ListItem,
  ListItemLink,
} from './ContactItem.styled';
import { useLanguage } from 'i18n';
// import { deleteContact } from 'redux/contactsSlice';
// import { deleteContact } from 'redux/actions';

export default function ContactItem({ contact }) {
  // const contacts = useSelector(getContacts);
  const { _id, name, phone, email, avatarURL, note } = contact;
  const dispatch = useDispatch();
  const location = useLocation();
  const { t } = useLanguage();
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [noteDraft, setNoteDraft] = useState(note ?? '');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const lastSubmittedNote = useRef(note ?? '');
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

  useEffect(() => {
    const savedNote = note ?? '';
    setNoteDraft(savedNote);
    lastSubmittedNote.current = savedNote;
  }, [note]);

  const onContactDelete = () => dispatch(fetchDeleteContact(_id));

  const saveNoteOnBlur = async () => {
    const savedNote = note ?? '';
    if (noteDraft === savedNote || noteDraft === lastSubmittedNote.current) {
      return;
    }

    lastSubmittedNote.current = noteDraft;
    setIsSavingNote(true);
    const result = await dispatch(
      fetchUpdateContactNote({ contactId: _id, note: noteDraft })
    );
    setIsSavingNote(false);

    if (fetchUpdateContactNote.rejected.match(result)) {
      lastSubmittedNote.current = savedNote;
    }
  };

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
        <ContactContent>
          <ContactSummary>
            <ContactName>{name}</ContactName>
          </ContactSummary>
          {(phone || email) && (
            <ContactDetails>
              {phone && (
                <ContactDetail>
                  <span>{t('contacts.phone')}</span>
                  <b>{phone}</b>
                </ContactDetail>
              )}
              {email && (
                <ContactDetail>
                  <span>{t('contacts.email')}</span>
                  <b>{email}</b>
                </ContactDetail>
              )}
            </ContactDetails>
          )}
        </ContactContent>
      </ListItemLink>
      <ContactNoteEditor>
        <ContactNoteField
          id={`contact-note-${_id}`}
          rows={1}
          value={noteDraft}
          aria-label={t('contacts.note')}
          placeholder={t('contacts.notePlaceholder')}
          disabled={isSavingNote}
          aria-busy={isSavingNote}
          onChange={event => setNoteDraft(event.target.value)}
          onBlur={saveNoteOnBlur}
        />
      </ContactNoteEditor>
      <DelBtnItem type="button" onClick={onContactDelete}>
        {t('tasks.delete')}
      </DelBtnItem>
    </ListItem>
  );
}
