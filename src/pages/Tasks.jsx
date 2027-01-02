import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import TaskList from 'components/TaskList/TaskList';
import TaskEditor from 'components/TaskEditor/TaskEditor';
// import TaskEditor from 'components/TaskEditor/WhisperTaskEditor'; // Disabled for now; kept for later.
import { TasksGlobalStyle } from './Tasks.styled';
import { Box } from 'components/GlobalStyle';
import { fetchTasks } from 'redux/tasks/operations';
import { useLanguage } from 'i18n';

export default function Tasks() {
  const dispatch = useDispatch();
  const { t } = useLanguage();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <HelmetProvider>
      <Box>
        <Helmet>
          <title>{t('tasks.pageTitle')}</title>
        </Helmet>

        <h1>{t('tasks.heading')}</h1>
        <TaskEditor />
        <TaskList />
        <TasksGlobalStyle />
      </Box>
    </HelmetProvider>
  );
}
