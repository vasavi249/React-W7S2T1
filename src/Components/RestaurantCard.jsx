function RestaurantCard(props){
    return(
        <div className="card">
            <img src={props.image} width="200"/>
            <h2>{props.name}</h2>
            <p>{props.cuisine}</p>
            <p>{props.rating}</p>
            <p>{props.location}</p>
        </div>
    )
}

export default RestaurantCard;