import './chat.css'
import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { addMessage, setMessages } from '../feature/messageSlice'

function Chat() {
    const name = useSelector((state) => state.user.name)
    const storedRoom = useSelector((state) => state.user.room)
    const messages = useSelector((state) => state.message.messages) || []
    const { roomName } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const socketRef = useRef(null)

    const room = storedRoom || (roomName ? decodeURIComponent(roomName) : '')

    useEffect(() => {
        if (!name || !room) {
            navigate('/')
            return
        }

        dispatch(setMessages([]))

        const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
        const socketUrl = `${protocol}://${window.location.host}/ws/chat/${encodeURIComponent(room)}/`
        const socket = new WebSocket(socketUrl)
        socketRef.current = socket

        socket.onopen = () => {
            console.log('WebSocket connected to', socketUrl)
        }

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data)
                if (data.message) {
                    dispatch(addMessage(data.message))
                }
            } catch (error) {
                console.error('Invalid WebSocket message', error)
            }
        }

        socket.onclose = () => {
            console.log('WebSocket disconnected')
        }

        socket.onerror = (error) => {
            console.error('WebSocket error', error)
        }

        return () => {
            if (socketRef.current) {
                socketRef.current.close()
            }
        }
    }, [name, room, navigate, dispatch])

    const handleSendMessage = (event) => {
        event.preventDefault()

        const input = event.target.elements[0]
        const text = input.value.trim()

        if (!text) {
            return
        }

        const socket = socketRef.current
        if (socket && socket.readyState === WebSocket.OPEN) {
            const messagePayload = {
                sender: name,
                room,
                text,
                timestamp: new Date().toISOString(),
            }
            socket.send(JSON.stringify({ message: messagePayload }))
            input.value = ''
        } else {
            alert('WebSocket is not connected yet. Please wait a moment and try again.')
        }
    }

    

  return (
    <div className="chat-container">
        <Navbar />
        <div className="chat-area">
            <div className="messages-area">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.sender === name ? 'own-message' : 'sender-message'}`}>
                        <div className="message-sender">{msg.sender}</div>
                        <div className="message-text">{msg.text}</div>
                    </div>
                ))}
            </div>
            <form className="input-area" onSubmit={handleSendMessage}>
                <input type="text" placeholder="Type your message here..." />
                <button type="submit">Send</button>
            </form>
        </div>
    </div>
  )
}

export default Chat