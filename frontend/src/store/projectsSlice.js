import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api';

export const fetchProjects = createAsyncThunk('projects/fetch', async () => {
  const res = await API.get('/projects');
  return res.data;
});

export const createProject = createAsyncThunk('projects/create', async (payload) => {
  const res = await API.post('/projects', payload);
  return res.data;
});

const projectsSlice = createSlice({
  name: 'projects',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchProjects.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchProjects.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(createProject.fulfilled, (s, a) => { s.items.push(a.payload); });
  }
});

export default projectsSlice.reducer;
