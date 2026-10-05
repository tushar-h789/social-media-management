import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ClientIdState = {
  id: string | null;
  name: string | null;
};

const initialState: ClientIdState = {
  id: null,
  name: null,
};

const clientIdSlice = createSlice({
  name: "clientId",
  initialState,
  reducers: {
    setClient: (
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) => {
      state.id = action.payload.id;
      state.name = action.payload.name;
    },
    setId: (state, action: PayloadAction<string | null>) => {
      state.id = action.payload;
    },
  },
});

export const { setClient, setId } = clientIdSlice.actions;
export default clientIdSlice.reducer;
