const Card = ({img, name, phoneNumber, email}) => {
    return (
        <div className="card-container">
            <div className="image-container">
                <img className="card-image" src={img} alt={name} />
            </div>
            <h2>{name}</h2>
            <p>{phoneNumber}</p>
            <p>{email}</p>
        </div>
    )
}
export default Card;