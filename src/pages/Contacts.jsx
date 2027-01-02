import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import ContactForm from 'components/ContactForm/ContactForm';
import ContactList from 'components/ContactList/ContactList';
import Filter from 'components/Filter/Filter';
import CountOfContacts from 'components/CountOfContacts/CountOfContacts';
import Message from 'components/Message/Message';

import { fetchContacts } from 'redux/contacts/operations';
import { selectTotalContacts } from 'redux/contacts/selectors';
import { Box } from 'components/GlobalStyle';
import {
  ContactDirectory,
  ContactSidebar,
  ContactsDesk,
  ContactsGlobalStyle,
} from './Contacts.styled';
import { useLanguage } from 'i18n';
// import { Toaster } from 'react-hot-toast';

export default function Contacts() {
  const dispatch = useDispatch();
  const totalContacts = useSelector(selectTotalContacts);
  const { t } = useLanguage();

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <HelmetProvider>
      <Box>
        <Helmet>
          <title>{t('contacts.pageTitle')}</title>
        </Helmet>

        <h1>{t('contacts.appTitle')}</h1>
        <ContactsDesk>
          <ContactSidebar>
            <ContactForm />
          </ContactSidebar>
          <ContactDirectory>
            <h2>{t('contacts.heading')}</h2>
            <CountOfContacts />
            <Filter />
            {totalContacts === 0 ? (
              <Message message={t('contacts.empty')} />
            ) : (
              <ContactList />
            )}
          </ContactDirectory>
        </ContactsDesk>
        <ContactsGlobalStyle />
        {/* <Toaster /> */}
      </Box>
    </HelmetProvider>
  );
}
