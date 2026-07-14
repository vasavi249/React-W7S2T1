function TravelCard(props){
    return(
        <div className="card">
            <img src={props.image} width="200"/>
            <h2>{props.place}</h2>
            <p>{props.country}</p>
            <p>{props.description}</p>
        </div>
    )
}

export default TravelCard;