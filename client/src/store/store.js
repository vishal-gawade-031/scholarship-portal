import { configureStore, combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import scholarshipReducer from './slices/scholarshipSlice';
import applicationReducer from './slices/applicationSlice';
import notificationReducer from './slices/notificationSlice';
import adminReducer from './slices/adminSlice';

const appReducer = combineReducers({
  auth: authReducer,
  scholarships: scholarshipReducer,
  applications: applicationReducer,
  notifications: notificationReducer,
  admin: adminReducer,
});

const rootReducer = (state, action) => {
  if (
    action.type === 'auth/logout' ||
    action.type === 'auth/logoutUser/fulfilled' ||
    action.type === 'auth/logoutUser/rejected' ||
    action.type === 'auth/getMe/rejected' ||
    action.type === 'auth/register/fulfilled'
  ) {
    localStorage.removeItem('tribal_token');
    localStorage.removeItem('tribal_user');
    state = {
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        isCheckingAuth: false,
        isLoading: false,
        error: null,
      },
    };
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
