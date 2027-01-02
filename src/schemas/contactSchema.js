import * as Yup from 'yup';
import { translate } from 'i18n';

export const contactSchema = Yup.object().shape({
  name: Yup.string()
    .matches(
      /^\p{L}[\p{L}\p{M}]*(?:[ '\u2019-]\p{L}[\p{L}\p{M}]*)*$/u,
      () => translate('validation.nameFormat')
    )
    .required(() => translate('validation.required')),
  phone: Yup.string(),
  email: Yup.string()
    .transform((value, originalValue) =>
      originalValue?.trim() ? value : undefined
    )
    .email(() => translate('validation.email')),
  avatarURL: Yup.string()
    .transform((value, originalValue) =>
      originalValue?.trim() ? value : undefined
    )
    .url(() => translate('validation.url')),
  // .matches(
  //   /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/,
  //   'Wrong number format'
  // )
  // .required('Must be filled'),
});
