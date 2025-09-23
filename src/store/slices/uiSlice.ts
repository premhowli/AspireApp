import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
  isInitialized: boolean;
  activeCardId: string | null;
  isNumberHidden: boolean;
}

const initialState: UiState = {
  isInitialized: false,
  activeCardId: null,
  isNumberHidden: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
    
    setActiveCardId: (state, action: PayloadAction<string | null>) => {
      state.activeCardId = action.payload;
    },
    
    toggleNumberVisibility: (state) => {
      state.isNumberHidden = !state.isNumberHidden;
    },
    
    setNumberVisibility: (state, action: PayloadAction<boolean>) => {
      state.isNumberHidden = action.payload;
    },
  },
});

// Export actions
export const {
  setInitialized,
  setActiveCardId,
  toggleNumberVisibility,
  setNumberVisibility,
} = uiSlice.actions;

// Export reducer
export default uiSlice.reducer;
