import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Import reducers
import authReducer from './slices/authSlice';
import projectsReducer from './slices/projectsSlice';
import proposalsReducer from './slices/proposalsSlice';
import uiReducer from './slices/uiSlice';

// Configuration de Redux Persist
const persistConfig = {
  key: 'worka-root',
  version: 1,
  storage,
  whitelist: ['auth', 'ui'], // Seulement ces slices seront persistés
};

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
  projects: projectsReducer,
  proposals: proposalsReducer,
  ui: uiReducer,
});

// Créer le persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);

// Types pour TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
