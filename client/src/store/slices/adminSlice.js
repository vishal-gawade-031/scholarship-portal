import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchAdminAnalytics = createAsyncThunk(
  'admin/fetchAnalytics',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/admin/analytics');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch analytics');
    }
  }
);

export const fetchVerificationQueue = createAsyncThunk(
  'admin/fetchQueue',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/verification/queue', { params });
      return response.data.applications;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch queue');
    }
  }
);

export const fetchOfficerStats = createAsyncThunk(
  'admin/fetchOfficerStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/verification/statistics');
      return response.data.stats;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const processApplicationAction = createAsyncThunk(
  'admin/processAction',
  async ({ applicationId, action, remarks, deficiencyFields }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/verification/${applicationId}/action`, {
        action,
        remarks,
        deficiencyFields,
      });
      return response.data.application;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to process action');
    }
  }
);

export const fetchAllStudents = createAsyncThunk('admin/fetchStudents', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/students');
    return response.data.students;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

export const fetchAllInstitutions = createAsyncThunk('admin/fetchInstitutions', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/institutions');
    return response.data.institutions;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

export const fetchAllOfficers = createAsyncThunk('admin/fetchOfficers', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/officers');
    return response.data.officers;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message);
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    analytics: null,
    queue: [],
    officerStats: null,
    students: [],
    institutions: [],
    officers: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Analytics
      .addCase(fetchAdminAnalytics.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAdminAnalytics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.analytics = action.payload;
      })
      .addCase(fetchAdminAnalytics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Queue
      .addCase(fetchVerificationQueue.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchVerificationQueue.fulfilled, (state, action) => {
        state.isLoading = false;
        state.queue = action.payload;
      })
      .addCase(fetchVerificationQueue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Officer Stats
      .addCase(fetchOfficerStats.fulfilled, (state, action) => {
        state.officerStats = action.payload;
      })
      // Students
      .addCase(fetchAllStudents.fulfilled, (state, action) => {
        state.students = action.payload;
      })
      // Institutions
      .addCase(fetchAllInstitutions.fulfilled, (state, action) => {
        state.institutions = action.payload;
      })
      // Officers
      .addCase(fetchAllOfficers.fulfilled, (state, action) => {
        state.officers = action.payload;
      });
  },
});

export default adminSlice.reducer;
