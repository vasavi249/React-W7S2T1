function MovieCard(props){
    return(
        <div className="card">
            <img src={props.poster} width="200"/>
            <h2>{props.title}</h2>
            <p>{props.genre}</p>
            <p>{props.rating}</p>
            <p>{props.year}</p>
        </div>
    )
}

export default MovieCard;