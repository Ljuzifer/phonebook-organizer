import { useDispatch } from 'react-redux';
import {
  Checkbox,
  DelButton,
  TaskThumb,
  TaskToggle,
  Text,
} from './TaskItem.styled';
import { fetchDeleteTask, fetchToggleTask } from 'redux/tasks/operations';
import { useLanguage } from 'i18n';

export default function TaskItem({ id, text, completed }) {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const handleDelete = () => {
    dispatch(fetchDeleteTask(id));
  };
  const handleToggle = () =>
    dispatch(fetchToggleTask({ taskId: id, completed }));

  return (
    <TaskThumb $completed={completed}>
      <TaskToggle>
        <Checkbox
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
          aria-label={t('tasks.toggleComplete', {
            task: text,
            state: t(completed ? 'tasks.incomplete' : 'tasks.complete'),
          })}
        />
        <Text $completed={completed}>{text}</Text>
      </TaskToggle>
      <DelButton type="button" onClick={handleDelete}>
        {t('tasks.delete')}
      </DelButton>
    </TaskThumb>
  );
}
