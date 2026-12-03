import './card.css'
//
function Card(props){
    return (
        <div className="Car">
        <h1>{props.title}</h1>
        <p>{props.dis}</p>
        </div>
    )
}

export default Card;