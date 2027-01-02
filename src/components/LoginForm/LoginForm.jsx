import { ErrorMessage, Field, Formik } from 'formik';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { logIn } from 'redux/auth/authOperations';
import { FormThumb } from './LoginForm.styled';
import { useLanguage } from 'i18n';

export const LoginForm = () => {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const formSchema = Yup.object({
    email: Yup.string()
      .email(t('validation.email'))
      .required(t('validation.required')),
    password: Yup.string()
      .min(8, t('validation.passwordMin'))
      .required(t('validation.required')),
  });

  const initialValues = { email: '', password: '' };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={formSchema}
      onSubmit={async (values, actions) => {
        try {
          await dispatch(logIn({ ...values })).unwrap();
          actions.resetForm();
        } catch (error) {
          console.error('Failed to login:', error);
        }
      }}
    >
      <FormThumb autoComplete="off">
        <label>
          {t('auth.email')}
          <Field type="email" name="email" placeholder={t('auth.enterEmail')} />
          <ErrorMessage name="email" component="b" />
        </label>
        <label>
          {t('auth.password')}
          <Field
            type="password"
            name="password"
            placeholder={t('auth.enterPassword')}
          />
          <ErrorMessage name="password" component="b" />
        </label>
        <button type="submit">{t('nav.login')}</button>
      </FormThumb>
    </Formik>
  );
};
