import { useDispatch } from 'react-redux';
import {
  Checkbox,
  DelButton,
  TaskThumb,
  TaskToggle,
  Text,
} from './TaskItem.styled';
import { fetchDeleteTask, fetchToggleTask } from 'redux/tasks/operations';

export default function TaskItem({ id, text, completed }) {
  const dispatch = useDispatch();
  const handleDelete = () => {
    dispatch(fetchDeleteTask(id));
  };
  const handleToggle = () =>
    dispatch(fetchToggleTask({ taskId: id, completed }));

  return (
    <TaskThumb>
      <TaskToggle>
        <Checkbox
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
          aria-label={`Mark task "${text}" as ${
            completed ? 'incomplete' : 'complete'
          }`}
        />
        <Text $completed={completed}>{text}</Text>
      </TaskToggle>
      <DelButton type="button" onClick={handleDelete}>
        Delete
      </DelButton>
    </TaskThumb>
  );
}
