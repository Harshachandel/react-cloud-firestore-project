import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

/* ================= CREATE ================= */
export const addMovie = createAsyncThunk("movie/add", async (data) => {
  const userId = localStorage.getItem("userId"); // ✅ FIX
  const newData = { userId, ...data };

  await addDoc(collection(db, "movieData"), newData); // ✅ FIX
  return newData;
});

/* ================= READ ================= */
export const getMovie = createAsyncThunk("movie/get", async () => {
  const userId = localStorage.getItem("userId"); // ✅ FIX
  const snapshot = await getDocs(collection(db, "movieData"));

  const arr = [];

  snapshot.docs.forEach((docu) => {   // ✅ FIX
    const newMovieData = {
      id: docu.id,
      ...docu.data(),                // ✅ FIX
    };
    arr.push(newMovieData);
  });

  const filterData = arr.filter((ele) => ele.userId === userId);
  return filterData;
});

/* ================= DELETE ================= */
export const deleteMovie = createAsyncThunk("movie/delete", async (id) => {
  await deleteDoc(doc(db, "movieData", id)); // ✅ FIX
  return id;
});

/* ================= UPDATE ================= */
export const updateMovie = createAsyncThunk(
  "movie/update",
  async ({ id, data }) => {
    await updateDoc(doc(db, "movieData", id), data); // ✅ FIX
    return { id, ...data };
  }
);

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    movie: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMovie.fulfilled, (state, action) => {
        state.movie = action.payload;
      })
      .addCase(addMovie.fulfilled, (state, action) => {
        state.movie.push(action.payload);
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.movie = state.movie.filter(
          (m) => m.id !== action.payload
        );
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        const index = state.movie.findIndex(
          (m) => m.id === action.payload.id
        );
        if (index !== -1) {
          state.movie[index] = action.payload;
        }
      });
  },
});

export default movieSlice.reducer;
