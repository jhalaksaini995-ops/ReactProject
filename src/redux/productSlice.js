import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// async thunk
export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async () => {
    const resp = await fetch('https://fakestoreapi.com/products');
    const jsonResp = await resp.json();
    console.log("json",jsonResp)
    return jsonResp; // ✅ array return
  }
);

const initialState = {
  items: [],
  status: 'idle',
  error: null
};

const productsSlice = createSlice({
  name: 'product',
  initialState,
  extraReducers: (builder) => {

    builder.addCase(fetchProducts.pending, (state) => {
      state.status = 'loading';
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = 'succeeded';
        state.items = action.payload;
    });

    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.error.message;
    });

  }
});

export default productsSlice.reducer;
