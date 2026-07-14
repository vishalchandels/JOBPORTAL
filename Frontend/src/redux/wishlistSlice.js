import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        savedJobs: [],
    },
    reducers: {
        setSavedJobs: (state, action) => {
            state.savedJobs = action.payload;
        },
    },
});

export const { setSavedJobs } = wishlistSlice.actions;
export default wishlistSlice.reducer;

