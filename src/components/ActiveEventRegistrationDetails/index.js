const ActiveEventRegistrationDetails = props => {
  const {status} = props
  const renderClosed = () => (
    <div className="container">
      <div className="main">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
          alt="registrations closed"
        />
        <h1 className="head">Registrations Are Closed Now!</h1>
        <p className="desc">
          Stay tuned. We will reopen the registrations soon!
        </p>
      </div>
    </div>
  )

  const rendernull = () => (
    <p className="desc">Click on an event, to view its registration details</p>
  )
  const renderRegisterMsg = () => (
    <div className="container">
      <div className="main">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
          alt="registered"
        />
        <h1 className="head">You have already Registered for the event</h1>
      </div>
    </div>
  )

  const yettoregister = () => (
    <div className="container">
      <div className="main">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
          alt=" yet to register"
        />

        <p className="desc">
          A live performance brings so much to your relationship with dance.
          Seeing the dance live can often make you fall in love with this
          beautiful art form.
        </p>
        <button className="brn" type="button">
          Register Here
        </button>
      </div>
    </div>
  )

  switch (status) {
    case 'REGISTRATIONS_CLOSED': {
      return renderClosed()
    }
    case 'REGISTERED': {
      return renderRegisterMsg()
    }
    case 'YET_TO_REGISTER': {
      return yettoregister()
    }
    default:
      return rendernull()
  }
}

export default ActiveEventRegistrationDetails
