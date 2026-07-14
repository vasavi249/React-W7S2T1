function TeamCard(props){
    return(
        <div className="card">
            <img src={props.image} width="150"/>
            <h2>{props.name}</h2>
            <p>{props.role}</p>
            <p>🔗 📘 📧</p>
        </div>
    )
}

export default TeamCard;