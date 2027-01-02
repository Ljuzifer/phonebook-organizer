import { ErrorMessage, Field, Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { register } from 'redux/auth/authOperations';
import { FormThumb } from './RegisterForm.styled';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from 'i18n';
// import LoadingSpinnerComponent from 'react-spinners-components';

export default function RegisterForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const formSchema = Yup.object({
    name: Yup.string().required(t('validation.required')),
    email: Yup.string()
      .email(t('validation.email'))
      .required(t('validation.required')),
    password: Yup.string()
      .min(8, t('validation.passwordMin'))
      .required(t('validation.required')),
  });

  // const handleSubmit = e => {
  //   e.preventDefault();
  //   const form = e.currentTarget;
  //   dispatch(
  //     register({
  //       name: form.elements.name.value,
  //       email: form.elements.email.value,
  //       password: form.elements.password.value,
  //     })
  //   );
  //   form.reset();
  // };

  const initialValues = { name: '', email: '', password: '' };

  return (
    <>
      <h2>{t('auth.registerHeading')}</h2>
      <h5>
        {t('auth.haveAccount')} <Link to="/login">{t('auth.loginLink')}</Link>
      </h5>
      <Formik
        initialValues={initialValues}
        validationSchema={formSchema}
        onSubmit={async (values, actions) => {
          // dispatch(register({ ...values }));
          // actions.resetForm();
          try {
            await dispatch(register({ ...values })).unwrap();
            actions.resetForm();
            navigate('/login');
          } catch (error) {
            console.error('Failed to register:', error);
          }
        }}
      >
        <FormThumb autoComplete="off">
          <label name="name">
            {t('auth.username')}
            <Field type="text" name="name" placeholder={t('auth.enterName')} />
            <ErrorMessage name="name" component="b" />
          </label>
          <label name="email">
            {t('auth.email')}
            <Field type="email" name="email" placeholder={t('auth.enterEmail')} />
            <ErrorMessage name="email" component="b" />
          </label>
          <label name="password">
            {t('auth.password')}
            <Field
              type="password"
              name="password"
              placeholder={t('auth.enterPassword')}
            />
            <ErrorMessage name="password" component="b" />
          </label>
          <button type="submit">{t('auth.register')}</button>
        </FormThumb>
      </Formik>
    </>
  );
}

// {/* <LoadingSpinnerComponent type={'Gear'} color={'black'} size={'88px'} />; */}
