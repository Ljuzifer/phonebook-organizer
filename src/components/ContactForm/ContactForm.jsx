import { Formik, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { selectContacts } from 'redux/contacts/selectors';
import { fetchAddContact } from 'redux/contacts/operations';
import { FormThumb } from './ContactForm.styled';
import { contactSchema } from 'schemas/contactSchema';
import { useLanguage } from 'i18n';

// const formSchema = Yup.object().shape({
//   name: Yup.string()
//     .matches(
//       /^[a-zA-Za-яА-Я]+(([' -][a-zA-Za-яА-Я ])?[a-zA-Za-яА-Я]*)*$/,
//       'Wrong name format'
//     )
//     .required('Must be filled'),
//   phone: Yup.string()
//     .matches(
//       /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/,
//       'Wrong number format'
//     )
//     .required('Must be filled'),
// });

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const { t } = useLanguage();

  const initialValues = { name: '', phone: '' };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={contactSchema}
      onSubmit={(values, actions) => {
        const enteredName = values.name;

        if (
          contacts.some(
            contact => contact.name.toLowerCase() === enteredName.toLowerCase()
          )
        ) {
          alert(t('contacts.duplicate', { name: enteredName }));
          return;
        }

        dispatch(fetchAddContact({ ...values }));
        actions.resetForm();
      }}
    >
      <FormThumb>
        <label>
          {t('contacts.name')}
          <Field name="name" placeholder={t('contacts.enterName')} />
          <ErrorMessage name="name" component="b" />
        </label>

        <label>
          {t('contacts.phone')}
          <Field type="tel" name="phone" placeholder={t('contacts.enterPhone')} />
          <ErrorMessage name="phone" component="b" />
        </label>

        <button type="submit">{t('contacts.add')}</button>
      </FormThumb>
    </Formik>
  );
}
