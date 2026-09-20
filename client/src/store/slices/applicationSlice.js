import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchMyApplications = createAsyncThunk(
  'applications/fetchMy',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/applications/my');
      return response.data.applications;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch applications');
    }
  }
);

export const fetchApplicationById = createAsyncThunk(
  'applications/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/applications/${id}`);
      return response.data.application;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch application details');
    }
  }
);

export const saveDraftApplication = createAsyncThunk(
  'applications/saveDraft',
  async (draftData, { rejectWithValue }) => {
    try {
      const response = await api.post('/applications/save-draft', draftData);
      return response.data.application;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to save application draft');
    }
  }
);

export const submitApplication = createAsyncThunk(
  'applications/submit',
  async (applicationId, { rejectWithValue }) => {
    try {
      const response = await api.post(`/applications/${applicationId}/submit`);
      return response.data.application;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to submit application');
    }
  }
);

export const fetchTrackingTimeline = createAsyncThunk(
  'applications/fetchTracking',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/applications/${id}/tracking`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load tracking timeline');
    }
  }
);

const applicationSlice = createSlice({
  name: 'applications',
  initialState: {
    myApplications: [],
    activeApplication: null,
    trackingData: null,
    isLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearActiveApplication: (state) => {
      state.activeApplication = null;
    },
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // My applications
      .addCase(fetchMyApplications.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myApplications = action.payload;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch single
      .addCase(fetchApplicationById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchApplicationById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.activeApplication = action.payload;
      })
      .addCase(fetchApplicationById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Save draft
      .addCase(saveDraftApplication.fulfilled, (state, action) => {
        state.activeApplication = action.payload;
        state.successMessage = 'Draft saved successfully.';
      })
      // Submit
      .addCase(submitApplication.fulfilled, (state, action) => {
        state.activeApplication = action.payload;
        state.successMessage = 'Application submitted successfully!';
      })
      // Tracking
      .addCase(fetchTrackingTimeline.fulfilled, (state, action) => {
        state.trackingData = action.payload;
      });
  },
});

export const { clearActiveApplication, clearMessages } = applicationSlice.actions;
export default applicationSlice.reducer;
