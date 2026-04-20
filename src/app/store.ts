import {configureStore} from "@reduxjs/toolkit";
import city from '../features/city/citySlice.ts'
import {weatherApi} from "../features/api/weatherActions.ts";



export const store = configureStore({
    reducer: {
        city,
        [weatherApi.reducerPath]: weatherApi.reducer
    },

    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(weatherApi.middleware)

})


// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch