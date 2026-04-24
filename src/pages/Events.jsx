import { useEffect, useState } from "react"
import { supabase } from "../services/supabaseclient.js"
import emailjs from "@emailjs/browser"

function Events() {

  const [events, setEvents] = useState([])
  const [user, setUser] = useState(null)

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [eventDate, setEventDate] = useState("")
  const [eventTime, setEventTime] = useState("")
  const [capacity, setCapacity] = useState("")

  useEffect(() => {
  fetchEvents()
  getUser()
  }, [])

  async function fetchEvents() {

    const { data, error } = await supabase
      .from("events")
      .select("*")

    if (error) {
      console.log(error)
    } else {
      setEvents(data)
    }

  }

  async function getUser() {
  const { data } = await supabase.auth.getUser()
  setUser(data.user)
  }

  

 async function addEvent() {

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    alert("You must be logged in")
    return
  }

  const { error } = await supabase
    .from("events")
    .insert([
      {
        title,
        description,
        event_date: eventDate,
        event_time: eventTime,
        capacity,
        host_id: user.id
      }
    ])

  if (error) console.log(error)
  else fetchEvents()
}

  async function deleteEvent(id) {

  const { data: { user } } = await supabase.auth.getUser()

  const { error } = await supabase
    .from("events")
    .delete()
    .eq("id", id)
    .eq("host_id", user.id)

  if (error) {
    console.log("Delete error:", error)
  } else {
    fetchEvents()
  }

}

  async function rsvpEvent(event) {

  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    alert("Please login first")
    return
  }

  const { error } = await supabase
    .from("rsvps")
    .insert([
      {
        event_id: event.id,
        guest_id: data.user.id,
        status: "Going"
      }
    ])

  if (error) {
    console.log(error)
    alert("RSVP failed")
  } else {
    alert("RSVP Sent!")
  }

}

async function signInUser() {

  const { error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  })

  if (error) {
    alert(error.message)
  } else {
    alert("Login successful")
  }

}


  return (

    <div>
      {user && <p>Welcome: {user.email}</p>}
      <h1>Event Management</h1>

      <h2>Create Event</h2>

      <input
        type="text"
        placeholder="Event Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Event Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={eventDate}
        onChange={(e) => setEventDate(e.target.value)}
      />

      <br /><br />

      <input
        type="time"
        value={eventTime}
        onChange={(e) => setEventTime(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Capacity"
        value={capacity}
        onChange={(e) => setCapacity(Number(e.target.value))}
      />

      <br /><br />

      <button onClick={addEvent}>
        Add Event
      </button>

      <hr />

      <h2>All Events</h2>

      {events.map((event) => (

        <div key={event.id}>

          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>Date: {event.event_date}</p>
          <p>Time: {event.event_time}</p>
          <p>Capacity: {event.capacity}</p>

          <button onClick={() => deleteEvent(event.id)}>
            Delete
          </button>

          <button onClick={() => rsvpEvent(event)}>
            RSVP
          </button>

          <hr />

        </div>

      ))}

    </div>

  )

}

export default Events