import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchScholarships = createAsyncThunk(
  'scholarships/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/scholarships', { params });
      return response.data.scholarships;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch scholarships');
    }
  }
);

export const fetchScholarshipById = createAsyncThunk(
  'scholarships/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/scholarships/${id}`);
      return response.data.scholarship;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch scholarship details');
    }
  }
);

export const checkEligibility = createAsyncThunk(
  'scholarships/checkEligibility',
  async (criteria, { rejectWithValue }) => {
    try {
      const response = await api.post('/scholarships/check-eligibility', criteria);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Eligibility check failed');
    }
  }
);

export const fetchRecommendations = createAsyncThunk(
  'scholarships/fetchRecommendations',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/scholarships/recommendations');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load recommendations');
    }
  }
);

const scholarshipSlice = createSlice({
  name: 'scholarships',
  initialState: {
    items: [],
    selectedScheme: null,
    eligibilityResult: null,
    recommendations: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearSelectedScheme: (state) => {
      state.selectedScheme = null;
    },
    clearEligibilityResult: (state) => {
      state.eligibilityResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All
      .addCase(fetchScholarships.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchScholarships.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchScholarships.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch By Id
      .addCase(fetchScholarshipById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchScholarshipById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedScheme = action.payload;
      })
      .addCase(fetchScholarshipById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Check Eligibility
      .addCase(checkEligibility.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkEligibility.fulfilled, (state, action) => {
        state.isLoading = false;
        state.eligibilityResult = action.payload;
      })
      .addCase(checkEligibility.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Personalized Recommendations
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.recommendations = action.payload;
      });
  },
});

export const { clearSelectedScheme, clearEligibilityResult } = scholarshipSlice.actions;
export default scholarshipSlice.reducer;
