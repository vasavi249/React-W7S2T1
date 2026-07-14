function EmployeeCard(props){
    return(
        <div className="card">
            <h2>{props.name}</h2>
            <p>{props.designation}</p>
            <p>{props.salary}</p>
            <p>{props.department}</p>
        </div>
    )
}

export default EmployeeCard;