import {createSlice, type PayloadAction} from "@reduxjs/toolkit";


interface WeatherInfo {
    country: string,
    city: string,
    temp: number,
    pressure: number,
    sunset: number,
}



const initialState: Partial<WeatherInfo> = {}

const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {
        setWeather: (state, action: PayloadAction<Partial<WeatherInfo>>) => {
            return {
                ...state, ...action.payload
            }}
    }
})

export const {setWeather} = weatherSlice.actions;
export default weatherSlice.reducer;
