import { useDispatch } from 'react-redux';
import { EditForm } from './TaskEditor.styled';
import { fetchAddTask } from 'redux/tasks/operations';

export default function TaskEditor() {
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    const form = e.currentTarget;
    const text = form.elements.text.value;

    if (text.trim() !== '') {
      dispatch(fetchAddTask({ text }));
      form.reset();
      return;
    }
    alert('Task cannot be empty. Enter some text!');
  };

  const handleKeyDown = e => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) {
      return;
    }

    e.preventDefault();
    e.currentTarget.form?.requestSubmit();
  };

  return (
    <EditForm onSubmit={handleSubmit}>
      <textarea
        id="task"
        name="text"
        rows={2}
        placeholder="Enter your task"
        onKeyDown={handleKeyDown}
      />
      <button type="submit">Add task</button>
    </EditForm>
  );
}
