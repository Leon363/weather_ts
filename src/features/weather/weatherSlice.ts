import {createSlice, type PayloadAction} from "@reduxjs/toolkit";


interface WeatherSlice {
    country?: string,
    city?: string,
    temp?: number,
    pressure?: number,
    sunset?: number,
}

const initialState: WeatherSlice = {}

const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {
        setWeather: (_state, action: PayloadAction<WeatherSlice>) => action.payload,
    }
})

export const {setWeather} = weatherSlice.actions;
export default weatherSlice.reducer;
