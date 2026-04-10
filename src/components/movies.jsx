import { useState } from "react";
import MovieForm from "./movieForm";
import MovieCard from "./movieCard";
import { v4 as uuid} from "uuid";

const Movies = () => {
    const [moviesArr, setMovies] = useState([]);
    const handleAddMoives = (newMovie) => {
        setMovies((oldState) => {return [...oldState, newMovie]});
    }  
    return (
        <>
            <MovieForm addMovies={handleAddMoives} ></MovieForm>
            <div>
                {moviesArr.map((movie) => <MovieCard key={uuid()} {...movie}></MovieCard>)}
            </div>
        </>
    )
}

export default Movies;