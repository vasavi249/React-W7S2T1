function CourseCard(props){
    return(
        <div className="card">
            <h2>{props.course}</h2>
            <p>{props.duration}</p>
            <p>{props.trainer}</p>
            <p>{props.fee}</p>
        </div>
    )
}

export default CourseCard;