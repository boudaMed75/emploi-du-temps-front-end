import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllEnseignants } from '../../api/apiServices/adminServices/enseignantService';


export const fetchEmploye = createAsyncThunk(
  "professor/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllProfessor();
      return data; 
    } catch (error) {
      console.error("Erreur lors du fetch des encadrants :", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



const employeSlice = createSlice({
    name: 'professor',
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchEmploye.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchEmploye.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchEmploye.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default employeSlice.reducer;



