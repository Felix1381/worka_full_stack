import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IProject, ProjectCategory } from '@/types';

interface ProjectsState {
  projects: IProject[];
  currentProject: IProject | null;
  filters: {
    category: string;
    skill: string;
    search: string;
    status: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: ProjectsState = {
  projects: [],
  currentProject: null,
  filters: {
    category: 'all',
    skill: '',
    search: '',
    status: 'open',
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  },
  isLoading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action: PayloadAction<IProject[]>) => {
      state.projects = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setCurrentProject: (state, action: PayloadAction<IProject | null>) => {
      state.currentProject = action.payload;
    },
    addProject: (state, action: PayloadAction<IProject>) => {
      state.projects.unshift(action.payload);
    },
    updateProject: (state, action: PayloadAction<IProject>) => {
      const index = state.projects.findIndex(p => p._id === action.payload._id);
      if (index !== -1) {
        state.projects[index] = action.payload;
      }
      if (state.currentProject?._id === action.payload._id) {
        state.currentProject = action.payload;
      }
    },
    deleteProject: (state, action: PayloadAction<string>) => {
      state.projects = state.projects.filter(p => p._id !== action.payload);
      if (state.currentProject?._id === action.payload) {
        state.currentProject = null;
      }
    },
    setFilters: (state, action: PayloadAction<Partial<ProjectsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1; // Reset to first page on filter change
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    setPagination: (state, action: PayloadAction<Partial<ProjectsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearProjects: (state) => {
      state.projects = [];
      state.currentProject = null;
    },
  },
});

export const {
  setProjects,
  setCurrentProject,
  addProject,
  updateProject,
  deleteProject,
  setFilters,
  resetFilters,
  setPagination,
  setLoading,
  setError,
  clearProjects,
} = projectsSlice.actions;

export default projectsSlice.reducer;
