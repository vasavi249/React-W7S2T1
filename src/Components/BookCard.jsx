function BookCard(props){
    return(
        <div className="card">
            <img src={props.cover} width="200"/>
            <h2>{props.title}</h2>
            <p>{props.author}</p>
            <p>{props.price}</p>
            <p>{props.category}</p>
        </div>
    )
}

export default BookCard;