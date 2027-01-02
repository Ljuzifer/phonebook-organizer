import { useSelector } from 'react-redux';
import {
  selectTotalContacts,
  selectVisibleContacts,
} from 'redux/contacts/selectors';
import { ItemsCount } from './CountOfContacts.styled';
import { useLanguage } from 'i18n';

export default function CountOfContacts() {
  const visibleContacts = useSelector(selectVisibleContacts);
  const totalContacts = useSelector(selectTotalContacts);
  const { t } = useLanguage();

  return (
    <ItemsCount>
      <div>
        <span>{t('contacts.total')}</span>
        <b>{totalContacts}</b>
      </div>
      <div>
        <span>{t('contacts.shown')}</span>
        <b>{visibleContacts.length}</b>
      </div>
    </ItemsCount>
  );
}
