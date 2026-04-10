const MovieCard = (props) => {
    console.log(props);
    const {movieName, releaseDate, description} = props;
    return (
        <>
            <div className="movieCard">
                <label>Name: {movieName}</label>
                <label>Release date: {releaseDate}</label>
                <label>description:</label>
                <p>{description}</p>
            </div>
        </>
    )
}

export default MovieCard;