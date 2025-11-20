import { useState } from 'react'
import styles from './JoinRoom.module.css'

function JoinRoom({ onJoin }) {
  const [username, setUsername] = useState('')
  const [room, setRoom] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username.trim() && room.trim()) {
      onJoin(username.trim(), room.trim())
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Join Chat Room</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Enter room name"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className={styles.input}
          required
        />
        <button type="submit" className={styles.button}>
          Join Room
        </button>
      </form>
    </div>
  )
}

export default JoinRoom
