import { useState } from 'react'
import Chat from './components/Chat/Chat'
import JoinRoom from './components/JoinRoom/JoinRoom'
import styles from './App.module.css'

function App() {
  const [isJoined, setIsJoined] = useState(false)
  const [roomData, setRoomData] = useState({ username: '', room: '' })

  const handleJoin = (username, room) => {
    setRoomData({ username, room })
    setIsJoined(true)
  }

  const handleLeave = () => {
    setIsJoined(false)
    setRoomData({ username: '', room: '' })
  }

  return (
    <div className={styles.app}>
      {!isJoined ? (
        <JoinRoom onJoin={handleJoin} />
      ) : (
        <Chat
          username={roomData.username}
          room={roomData.room}
          onLeave={handleLeave}
        />
      )}
    </div>
  )
}

export default App
