import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { defaultCurrentPage, defaultTotalData } from "~/assets/data/constants";
import type { TAnimeState } from "~/types/anime";
import type { TAsyncThunkPayload } from "~/types/redux";
import { api } from "~/utils/api";

export const getAnimes = createAsyncThunk(
  "anime/getAnimes",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const response = await api.get(`/anime`, {
        params: {
          ...payload,
          type: "movie",
          order_by: "score",
          sort: "desc",
        },
      });

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(error?.response?.data?.message || error.message);
    }
  }
);

export const getAnime = createAsyncThunk(
  "anime/getAnime",
  async (payload: TAsyncThunkPayload, thunkAPI) => {
    try {
      const { id } = payload;

      console.log("payload", payload);

      const response = await api.get(`/anime/${id}`);

      return response.data;
    } catch (error: any) {
      console.error(error);
      return thunkAPI.rejectWithValue(error?.response?.data?.message || error.message);
    }
  }
);

const initialState: TAnimeState = {
  animes: {
    current_page: defaultCurrentPage,
    total_record: defaultTotalData,
    has_next: true,
    records: [],
  },
  isAnimesLoading: true,
  animesSuccess: null,
  animesError: null,

  anime: null,
  isAnimeLoading: true,
  animeSuccess: null,
  animeError: null,
};

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    resetAnimes: state => {
      state.animes = {
        current_page: defaultCurrentPage,
        total_record: defaultTotalData,
        has_next: true,
        records: [],
      };

      state.isAnimesLoading = false;
      state.animesSuccess = null;
      state.animesError = null;
    },
    resetAnime: state => {
      state.anime = null;

      state.isAnimeLoading = false;
      state.animeSuccess = null;
      state.animeError = null;
    },
  },
  extraReducers: builder => {
    return builder
      .addCase(getAnimes.pending, state => {
        state.animesSuccess = null;
        state.animesError = null;
        state.isAnimesLoading = true;
      })
      .addCase(getAnimes.rejected, (state, action) => {
        state.animesError = action.payload;
        state.isAnimesLoading = false;
      })
      .addCase(getAnimes.fulfilled, (state, action) => {
        const { data, pagination } = action.payload;

        state.animes = {
          has_next: pagination.has_next_page,
          current_page: pagination.current_page,
          total_record: pagination.items.total,
          records: data,
        };

        state.animesSuccess = action.payload?.message || "Success get data";
        state.isAnimesLoading = false;
      })

      .addCase(getAnime.pending, state => {
        state.animeSuccess = null;
        state.animeError = null;
        state.isAnimeLoading = true;
      })
      .addCase(getAnime.rejected, (state, action) => {
        state.animeError = action.payload;
        state.isAnimeLoading = false;
      })
      .addCase(getAnime.fulfilled, (state, action) => {
        state.anime = action.payload.data;
        state.animeSuccess = action.payload?.message || "Success get data";
        state.isAnimeLoading = false;
      });
  },
});

export const { resetAnimes, resetAnime } = animeSlice.actions;
export const animeReducer = animeSlice.reducer;
