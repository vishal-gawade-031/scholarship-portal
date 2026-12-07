import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const clearStoredSession = () => {
  localStorage.removeItem('tribal_token');
  localStorage.removeItem('tribal_user');
  sessionStorage.clear();
};

const safeParseStoredUser = () => {
  try {
    const raw = localStorage.getItem('tribal_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    clearStoredSession();
    return null;
  }
};

// Load initial user & token from localStorage if available
const token = localStorage.getItem('tribal_token');
const user = token ? safeParseStoredUser() : null;

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await api.post('/auth/login', credentials);
    const { token, user } = response.data;
    localStorage.setItem('tribal_token', token);
    localStorage.setItem('tribal_user', JSON.stringify(user));
    return { token, user };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to login');
  }
});

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    clearStoredSession();
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to register');
  }
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  try {
    if (localStorage.getItem('tribal_token')) {
      await api.post('/auth/logout');
    }
  } catch {
    // Always clear client session even if server request fails
  } finally {
    clearStoredSession();
  }
  return true;
});

export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/auth/me');
    localStorage.setItem('tribal_user', JSON.stringify(response.data.user));
    return response.data.user;
  } catch (error) {
    clearStoredSession();
    return rejectWithValue(error.response?.data?.message || 'Session expired');
  }
});

export const updateAccount = createAsyncThunk('auth/updateAccount', async (payload, { rejectWithValue }) => {
  try {
    const response = await api.put('/auth/account', payload);
    localStorage.setItem('tribal_user', JSON.stringify(response.data.user));
    return response.data.user;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update account');
  }
});

export const changePassword = createAsyncThunk('auth/changePassword', async (payload, { rejectWithValue }) => {
  try {
    const response = await api.put('/auth/change-password', payload);
    if (response.data.token) {
      localStorage.setItem('tribal_token', response.data.token);
    }
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to change password');
  }
});

export const updateStudentProfile = createAsyncThunk('auth/updateProfile', async (payload, { rejectWithValue }) => {
  try {
    const response = await api.put('/auth/profile', payload);
    localStorage.setItem('tribal_user', JSON.stringify(response.data.user));
    return response.data.user;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: user,
    token: token,
    isAuthenticated: !!token && !!user,
    isCheckingAuth: !!token,
    isLoading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      clearStoredSession();
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isCheckingAuth = false;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isCheckingAuth = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Register (do NOT auto-login; redirect user to login page)
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.isCheckingAuth = false;
        state.token = null;
        state.user = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.isCheckingAuth = false;
        state.error = null;
      })
      // Get Me
      .addCase(getMe.pending, (state) => {
        state.isCheckingAuth = true;
      })
      .addCase(getMe.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isCheckingAuth = false;
      })
      .addCase(getMe.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.isCheckingAuth = false;
      })
      // Update Account
      .addCase(updateAccount.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // Change Password
      .addCase(changePassword.fulfilled, (state, action) => {
        if (action.payload?.token) {
          state.token = action.payload.token;
        }
      })
      // Update Profile
      .addCase(updateStudentProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
