import React from 'react';
import { useChatRoomsApp } from './useChatRoomsApp';
import './ChatRoomsApp.css';

function ChatRoomsApp({ a11y = { reducedMotion: false } }) {
  const {
    rooms,
    activeRoom,
    activeRoomId,
    newRoomName,
    author,
    messageText,
    statusMessage,
    roomError,
    messageError,
    setActiveRoomId,
    handleNewRoomNameChange,
    setAuthor,
    handleMessageTextChange,
    createRoom,
    sendMessage,
    resetChat
  } = useChatRoomsApp();

  return (
    <div className="chat-layout" data-reduced-motion={a11y.reducedMotion ? 'true' : 'false'}>
      <p className="task-description">
        Імітація обміну повідомленнями: створення чат-кімнат і надсилання повідомлень.
      </p>
      <p className="task-description">Дані зберігаються після перезавантаження сторінки.</p>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </p>

      <aside className="rooms-panel" aria-label="Список кімнат">
        <h3>Кімнати</h3>
        {rooms.length ? (
          <ul>
            {rooms.map((room) => (
              <li key={room.id}>
                <button
                  type="button"
                  className={room.id === activeRoomId ? 'room-btn active' : 'room-btn'}
                  onClick={() => setActiveRoomId(room.id)}
                  aria-pressed={room.id === activeRoomId}
                >
                  {room.name}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Кімнат ще немає. Створи першу кімнату нижче.</p>
        )}

        <form onSubmit={createRoom} className="room-form">
          <label htmlFor="new-room">Нова кімната</label>
          <input
            id="new-room"
            value={newRoomName}
            onChange={(e) => handleNewRoomNameChange(e.target.value)}
            placeholder="Наприклад: Frontend"
            aria-describedby="new-room-help new-room-error"
            aria-invalid={roomError ? 'true' : 'false'}
          />
          <small id="new-room-help">Введіть назву і натисніть кнопку “Створити”.</small>
          {roomError && (
            <p id="new-room-error" className="error-text" role="alert">
              {roomError}
            </p>
          )}
          <button type="submit">Створити</button>
        </form>
      </aside>

      <section className="messages-panel" aria-label="Область повідомлень">
        <h3>{activeRoom?.name || 'Оберіть кімнату'}</h3>

        <div className="messages-list" role="log" aria-live="polite" aria-relevant="additions text">
          {activeRoom?.messages.length ? (
            activeRoom.messages.map((message) => (
              <article key={`${activeRoom.id}-${message.id}`} className="message-item">
                <header>
                  <strong>{message.author}</strong>
                  <time>{message.time}</time>
                </header>
                <p>{message.text}</p>
              </article>
            ))
          ) : (
            <p>{activeRoom ? 'Поки що тут немає повідомлень.' : 'Спочатку створіть кімнату.'}</p>
          )}
        </div>

        <form onSubmit={sendMessage} className="message-form">
          <label htmlFor="author">Імʼя</label>
          <input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} required />

          <label htmlFor="message-text">Повідомлення</label>
          <textarea
            id="message-text"
            value={messageText}
            onChange={(e) => handleMessageTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.ctrlKey && e.key === 'Enter') sendMessage(e);
            }}
            rows={3}
            required
            disabled={!activeRoom}
            aria-describedby="message-help message-error"
            aria-invalid={messageError ? 'true' : 'false'}
          />
          <small id="message-help">Натисніть “Відправити” або `Ctrl + Enter`.</small>
          {messageError && (
            <p id="message-error" className="error-text" role="alert">
              {messageError}
            </p>
          )}

          <button type="submit" disabled={!activeRoom}>
            Відправити
          </button>
          <button type="button" onClick={resetChat}>
            Очистити програму
          </button>
        </form>
      </section>
    </div>
  );
}

export default ChatRoomsApp;
