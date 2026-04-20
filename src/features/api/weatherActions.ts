import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {api_key, base_url} from "../../utils/constants.ts";

import type {WeatherInfoResponse} from "../../utils/types";

export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    endpoints: builder => ({
        getWeatherByCity: builder.query<WeatherInfoResponse, string>({
            query: (city: string) => `?q=${city}&appid=${api_key}&units=metric`
        })
    })
})

export const {useGetWeatherByCityQuery} = weatherApi;

// import {api_key, base_url} from "../../utils/constants.ts";
// import {createAsyncThunk} from "@reduxjs/toolkit";
// import type {WeatherInfo} from "../../utils/types";
//
//
// export const fetchWeather = createAsyncThunk<WeatherInfo, string> (
//     'weather/fetchWeather',
//     async (city: string) => {
//         try {
//             const res = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
//
//             if (!res.ok) {
//                 // Если город не найден или API упал
//                 throw new Error("Enter correct city name");
//             }
//
//             const data = await res.json();
//         return {
//             transformResponce:(data: WeatherInfoResponse) => {
//             country: data.sys.country,
//             city: data.name,
//             temp: data.main.temp,
//             pressure: data.main.pressure,
//             sunset: data.sys.sunset * 1000
//         };
//
//
//     }
//     catch {}
// })
