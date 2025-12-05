import './index.css'

const EventItem = props => {
  const {details} = props
  const {imageUrl, name, location, registrationStatus} = details
  const {onclicking} = props
  const display = () => onclicking(registrationStatus)

  return (
    <li className="event-item" onClick={display}>
      <button type="submit">
        <img src={imageUrl} alt="event" className="event-image" />
        <p className="event-name">{name}</p>
        <p className="event-location">{location}</p>
      </button>
    </li>
  )
}
export default EventItem
