import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AppBar from './AppBar/AppBar';
import Spinner from './Spinner/Spinner';
import { useDispatch } from 'react-redux';
import { refresh } from 'redux/auth/authOperations';
import { AppShell } from './Layout.styled';

export default function Layout() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(refresh());
  }, [dispatch]);
  return (
    <AppShell>
      <AppBar />
      <Suspense fallback={<Spinner />}>
        <Outlet />
      </Suspense>
    </AppShell>
  );
}
