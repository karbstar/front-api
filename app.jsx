import { useEffect, useState } from 'react'
import { addEvent, deleteEvent, getEvents, updateEvent } from './api.jsx'

const emptyEvent = { title: '', organizer: '', capacity: 1, ticketPrice: 0 }

function Capacity({cap}){
  

    return(
    <div>
          <div className="small text-uppercase text-secondary fw-bold">Total Capacity</div>
          <div id="total-capacity" className="fs-5 fw-bold text-dark">{cap.reduce((total, current) =>{return total + current.capacity}, 0) }</div>
    </div>)
}

function Revenue({rev}){
  
    return(
        <div className="border-start ps-4">
          <div className="small text-uppercase text-secondary fw-bold">Potential Revenue</div>
          <div id="total-revenue" className="fs-5 fw-bold text-success">${rev.reduce((total, current) =>{return total + current.ticketPrice}, 0).toFixed(2) }</div>
        </div>
    )
}

function AddForm({ onAdd }){
    const [title, setTitle] = useState('')
    const [organizer, setOrganizer] = useState('')
    const [capacity, setCapacity] = useState(1)
    const [ticketPrice, setTicketPrice] = useState(0)

    async function handleSubmit(event) {
    event.preventDefault()
    const saved = await onAdd({
      title,
      organizer,
      capacity: Number(capacity),
      ticketPrice: Number(ticketPrice),
    })

    if (saved === true) {
      setTitle('')
      setOrganizer('')
      setCapacity(1)
      setTicketPrice(0)
    }
  }

    return(
        <div className="card shadow-sm p-4 form-container">
          <h4 className="mb-3 text-primary fw-bold">Add New Event</h4>
          <form id="add-event-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="event-title" className="form-label fw-semibold">Event Title</label>
              <input
                id="event-title"
                name="title"
                type="text"
                className="form-control"
                placeholder="e.g. Cloud Computing Forum"
                required
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="event-organizer" className="form-label fw-semibold">Organizer</label>
              <input
                id="event-organizer"
                name="organizer"
                type="text"
                className="form-control"
                placeholder="e.g. CSIS Department"
                required
                onChange={(e) => setOrganizer(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="event-capacity" className="form-label fw-semibold">Capacity (Seats)</label>
              <input
                id="event-capacity"
                name="capacity"
                type="number"
                className="form-control"
                placeholder="e.g. 150"
                min="1"
                required
                onChange={(e) => setCapacity(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="event-ticket-price" className="form-label fw-semibold">Ticket Price ($)</label>
              <input
                id="event-ticket-price"
                name="ticketPrice"
                type="number"
                className="form-control"
                placeholder="e.g. 29.99"
                min="0"
                step="0.01"
                required
                onChange={(e) => setTicketPrice(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold py-2">
              + Create Event
            </button>
          </form>
        </div>
    )
}

function Eventcard({event, update, ondelete}){

    return(
        <div className="card h-100 shadow-sm event-card">
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title text-dark fw-bold mb-2">{event.title}</h5>
          <p className="card-text text-muted mb-1"><strong>Organizer:</strong> {event.organizer}</p>
          <p className="card-text text-muted mb-1"><strong>Capacity:</strong>{event.capacity} seats</p>
          <div className="mb-3">
            <label className="form-label fw-semibold small text-uppercase text-secondary mb-1" htmlFor="ticket-price-${event._id}">Ticket Price</label>
            <div className="input-group input-group-sm">
              <span className="input-group-text">$</span>
              <input
                id={event._id}
                type="number"
                className="form-control"
                min="0"
                step="0.01"
                value={event.ticketPrice}
                onChange={update}
              />
            </div>
          </div>
        </div>
        <button type="button" className="btn btn-outline-danger btn-sm w-100 fw-semibold" onClick={ondelete}>Cancel Event</button>
      </div>
    </div>
    )
}

export default function App() {
  const [events, setEventss] = useState([])



  useEffect(() => {
    async function loadEvents() {
      const { data, error } = await getEvents()

      if (error) {
        setError(error)
      } else {
        setEventss(data)
      }

      setLoading(false)
    }

    loadEvents()
  }, [])

  async function handleAdd(event) {
    const { data, error } = await addEvent(event)

    if (error) {
      setError(error)
      return false
    }

    setEventss((current) => [...current, data])
    setError(null)
    return true
  }

  async function hendelUpdate(event){
    const id = event.target.id
  const ticketPrice = Number(event.target.value)
  const { data, error } = await updateEvent(id, { ticketPrice })

  if (error) {
    setError(error)
    return
  }

  setEventss((current) => current.map((item) => String(item._id) === String(id) ? data : item))
  setError(null)
  }

  





  async function handleDelete(id) {
    const { error } = await deleteEvent(id)

    if (error) {
      setError(error)
      return false
    }

    setEventss((current) => current.filter((event) => String(event._id) !== String(id)))
    setError(null)
    return true
  }

  

  return (
    <>
    <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom gap-3">
      <div>
        <h1 className="fw-bold text-primary m-0 fs-2">CSIS 3380: Event Management Platform</h1>
        <p className="text-muted m-0">Full Stack Web Programming - Final Exam Practical</p>
      </div>
      <div className="metrics-box p-3 rounded border d-flex gap-4">
        <Capacity cap={events}/>
        <Revenue rev={events}/>
      </div>
    </header>

    <main className="row g-4">
      <section className="col-lg-4">
        <AddForm onAdd={handleAdd}/>
      </section>
      <section className="col-lg-8">
        <h4 className="mb-3 fw-bold text-dark">Active Events Collection</h4>
        <div id="event-list"></div>
      </section>
      {events.length > 0 && (
      <section className="col-lg-8">
        
        {events.map((event) => (
                <Eventcard
                  key={event._id}
                  event={event}
                  update={hendelUpdate}
                   ondelete={()=>{handleDelete(event._id)}}
                />
              ))}
            
      </section>
      )}
    </main>
    </>


    
  )
}
