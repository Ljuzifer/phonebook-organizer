import * as Yup from 'yup';
import { translate } from 'i18n';

export const contactSchema = Yup.object().shape({
  name: Yup.string()
    .matches(
      /^[a-zA-Za-яА-Я]+(([' -][a-zA-Za-яА-Я ])?[a-zA-Za-яА-Я]*)*$/,
      () => translate('validation.nameFormat')
    )
    .required(() => translate('validation.required')),
  phone: Yup.string(),
  // .matches(
  //   /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/,
  //   'Wrong number format'
  // )
  // .required('Must be filled'),
});
