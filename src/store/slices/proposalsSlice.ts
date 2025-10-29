import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IProposal } from '@/types';

interface ProposalsState {
  proposals: IProposal[];
  myProposals: IProposal[]; // Pour les freelancers
  receivedProposals: IProposal[]; // Pour les clients
  currentProposal: IProposal | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProposalsState = {
  proposals: [],
  myProposals: [],
  receivedProposals: [],
  currentProposal: null,
  isLoading: false,
  error: null,
};

const proposalsSlice = createSlice({
  name: 'proposals',
  initialState,
  reducers: {
    setProposals: (state, action: PayloadAction<IProposal[]>) => {
      state.proposals = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setMyProposals: (state, action: PayloadAction<IProposal[]>) => {
      state.myProposals = action.payload;
    },
    setReceivedProposals: (state, action: PayloadAction<IProposal[]>) => {
      state.receivedProposals = action.payload;
    },
    setCurrentProposal: (state, action: PayloadAction<IProposal | null>) => {
      state.currentProposal = action.payload;
    },
    addProposal: (state, action: PayloadAction<IProposal>) => {
      state.proposals.push(action.payload);
      state.myProposals.push(action.payload);
    },
    updateProposal: (state, action: PayloadAction<IProposal>) => {
      // Update in all arrays
      const updateInArray = (arr: IProposal[]) => {
        const index = arr.findIndex(p => p._id === action.payload._id);
        if (index !== -1) {
          arr[index] = action.payload;
        }
      };
      
      updateInArray(state.proposals);
      updateInArray(state.myProposals);
      updateInArray(state.receivedProposals);
      
      if (state.currentProposal?._id === action.payload._id) {
        state.currentProposal = action.payload;
      }
    },
    deleteProposal: (state, action: PayloadAction<string>) => {
      state.proposals = state.proposals.filter(p => p._id !== action.payload);
      state.myProposals = state.myProposals.filter(p => p._id !== action.payload);
      state.receivedProposals = state.receivedProposals.filter(p => p._id !== action.payload);
      
      if (state.currentProposal?._id === action.payload) {
        state.currentProposal = null;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearProposals: (state) => {
      state.proposals = [];
      state.myProposals = [];
      state.receivedProposals = [];
      state.currentProposal = null;
    },
  },
});

export const {
  setProposals,
  setMyProposals,
  setReceivedProposals,
  setCurrentProposal,
  addProposal,
  updateProposal,
  deleteProposal,
  setLoading,
  setError,
  clearProposals,
} = proposalsSlice.actions;

export default proposalsSlice.reducer;
