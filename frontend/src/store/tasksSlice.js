import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api';

export const fetchTasks = createAsyncThunk('tasks/fetch', async (projectId) => {
  const res = await API.get('/tasks', { params: projectId ? { projectId } : {} });
  return res.data;
});

export const createTask = createAsyncThunk('tasks/create', async (payload) => {
  const res = await API.post('/tasks', payload);
  return res.data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }) => {
  const res = await API.put(`/tasks/${id}`, data);
  return res.data;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => { s.status = 'loading' })
      .addCase(fetchTasks.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload })
      .addCase(fetchTasks.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
      .addCase(createTask.fulfilled, (s, a) => { s.items.push(a.payload) })
      .addCase(updateTask.fulfilled, (s, a) => {
        s.items = s.items.map(t => (t.id === a.payload.id ? a.payload : t));
      });
  }
});

export default tasksSlice.reducer;
