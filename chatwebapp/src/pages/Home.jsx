import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './home.css'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '../feature/userSlice'

// here we will get user and room detail and store it in the redux store and then navigate to the chat page. 

function Home() {
  const [roomName, setRoomName] = useState('')
  const [userName, setUserName] = useState('')

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleJoinRoom = (event) => {
    event.preventDefault()

    const trimmedRoom = roomName.trim()
    const trimmedUser = userName.trim()

    if (trimmedRoom && trimmedUser) {
      dispatch(setUser({ name: trimmedUser, room: trimmedRoom }))
      // navigate to chat page without any params since we are storing the user and room info in the redux store.
      navigate(`/chat/${encodeURIComponent(trimmedRoom)}`)
    } else {
      alert('Please enter both a room name and a user name.')
    }
  }

  return (
    <div className="App">
      <div className="container">
        <h1>Welcome to the Chat App</h1>

        <form className="join-room" onSubmit={handleJoinRoom}>
          <input
            type="text"
            placeholder="Enter room name"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter user name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <button type="submit">Join Room</button>
        </form>
      </div>
    </div>
  )
}

export default Home
