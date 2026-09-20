import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import scholarshipReducer from './slices/scholarshipSlice';
import applicationReducer from './slices/applicationSlice';
import notificationReducer from './slices/notificationSlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    scholarships: scholarshipReducer,
    applications: applicationReducer,
    notifications: notificationReducer,
    admin: adminReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
