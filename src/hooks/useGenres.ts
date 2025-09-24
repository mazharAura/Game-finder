import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

interface Genre{
    id: number;
    name: string;
    image_background: string;
    games_count: number;
}
interface FetchGenresResponse {
    count: number;
    results: Genre[];
}
const useGenres = () => {
   const [genres, setGenres]=useState<Genre[]>([]);
      const [error, setErrors]=useState('');
      const [isLoading, setLoading] =useState(false);
      useEffect(() => {
          const controller = new AbortController();
          setLoading(true);
          apiClient.get<FetchGenresResponse>('/genres')
          .then(res => {
              setGenres(res.data.results ?? []);
              console.log('GAMM',res.data);
              setLoading(false);
          })
          .catch(err => {
              if(err instanceof CanceledError) return;
              setErrors(err.message);
              setLoading(false);
          })
          return () => controller.abort();
          
      }, []);
      return {genres, error,isLoading};
}
export default useGenres;