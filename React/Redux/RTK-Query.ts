/* cspell: disable */

/*        RTK Query 

— это продвинутый инструмент для получения и кэширования данных, предназначенный для упрощения загрузки данных

API, встроенный в Redux Toolkit для получения и кэширования данных, - это RTK Query. 
RTK Query упрощает процесс получения данных и управления кэшированными данными в приложениях Redux, предоставляя мощное решение для эффективной обработки удаленных взаимодействий с данными.

RTK Query создан на основе ядра Redux Toolkit 
и использует API RTK, такие как createSlice и createAsyncThunk.
RTK Query входит в пакет @reduxjs/toolkit



*/

//  Необходимо использовать специфичную для React точку входа для импорта createApi
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Pokemon } from "./types";

// Определите службу, используя базовый URL-адрес и ожидаемые конечные точки
export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  endpoints: (builder) => ({
    getPokemonByName: builder.query<Pokemon, string>({
      query: (name) => `pokemon/${name}`,
    }),
  }),
});

// Экспорт перехватчиков для использования в функциональных компонентах, которые
// автоматически генерируются на основе определенных конечных точек
export const { useGetPokemonByNameQuery } = pokemonApi;
