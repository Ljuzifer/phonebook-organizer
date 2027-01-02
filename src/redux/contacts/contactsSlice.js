import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-hot-toast';
import { translate } from 'i18n';
import {
  fetchAddContact,
  fetchContacts,
  fetchDeleteContact,
  fetchEditContact,
  fetchUpdateContactNote,
} from './operations';

// export const toastLoading = toast.loading('', { position: 'top-center' });

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const handlePending = state => {
  state.isLoading = true;
  // toast.loading('Waiting...', {
  //   id: toastLoading,
  //   position: 'top-center',
  // });
};

const handleFulfilled = (state, action) => {
  state.isLoading = false;
  state.error = null;
  state.items = action.payload;
};

const handleRejected = (state, action) => {
  state.isLoading = false;
  state.error = action.payload;

  toast.error(state.error || translate('common.error'));
};

const handleAddFulfilled = (state, action) => {
  state.isLoading = false;
  state.error = null;
  state.items.push(action.payload);
  // const newState = {
  //   isLoading: false,
  //   error: null,
  //   items: [...state.items, action.payload],
  // };

  toast.success(translate('contacts.added'));
  // return newState;
  // return { ...state, items: [...state.items, action.payload] };
};

const handleDeleteFulfilled = (state, action) => {
  state.isLoading = false;
  state.error = null;
  state.items = state.items.filter(item => item._id !== action.payload._id);

  toast.success(translate('contacts.deleted'));

  // return {
  //   ...state,
  //   items: state.items.filter(item => item._id !== action.payload),
  // };
};

const handleEditFulfilled = (state, action) => {
  // toast.dismiss(toastLoading);
  // toast.success('Contact is updated!', {
  //   duration: 2800,
  //   position: 'top-center',
  // });
  state.isLoading = false;
  state.error = null;
  state.items = state.items.map(contact =>
    contact._id === action.payload._id ? action.payload : contact
  );

  // const newState = {
  //   ...state,
  //   items: state.items.map(contact =>
  //     contact._id === action.payload._id ? action.payload : contact
  //   ),
  // };

  // return newState;
};

const handleNoteFulfilled = (state, action) => {
  handleEditFulfilled(state, action);
  toast.success(translate('contacts.noteSaved'));
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(fetchContacts.pending, handlePending)
      .addCase(fetchContacts.fulfilled, handleFulfilled)
      .addCase(fetchContacts.rejected, handleRejected)
      .addCase(fetchAddContact.pending, handlePending)
      .addCase(fetchAddContact.fulfilled, handleAddFulfilled)
      .addCase(fetchAddContact.rejected, handleRejected)
      .addCase(fetchDeleteContact.pending, handlePending)
      .addCase(fetchDeleteContact.fulfilled, handleDeleteFulfilled)
      .addCase(fetchDeleteContact.rejected, handleRejected)
      .addCase(fetchEditContact.pending, handlePending)
      .addCase(fetchEditContact.fulfilled, handleEditFulfilled)
      .addCase(fetchEditContact.rejected, handleRejected)
      .addCase(fetchUpdateContactNote.pending, handlePending)
      .addCase(fetchUpdateContactNote.fulfilled, handleNoteFulfilled)
      .addCase(fetchUpdateContactNote.rejected, handleRejected);
  },
});

export const contactsReducer = contactsSlice.reducer;
