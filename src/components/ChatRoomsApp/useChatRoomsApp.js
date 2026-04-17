import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CHAT_ANNOUNCE_DELAY_MS,
  CHAT_DEFAULT_AUTHOR,
  CHAT_INITIAL_ROOMS,
  CHAT_LEGACY_STORAGE_KEYS,
  CHAT_STORAGE_KEY
} from '../../constants/chatConstants';
import { buildRoomId, formatChatTime } from '../../utils/chatHelpers';
import { clearLegacyChatState, loadChatState, saveChatState } from '../../utils/chatStorage';

export function useChatRoomsApp() {
  const saved = loadChatState(CHAT_STORAGE_KEY);
  const [rooms, setRooms] = useState(saved?.rooms || CHAT_INITIAL_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState(saved?.activeRoomId || '');
  const [newRoomName, setNewRoomName] = useState('');
  const [author, setAuthor] = useState(CHAT_DEFAULT_AUTHOR);
  const [messageText, setMessageText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [roomError, setRoomError] = useState('');
  const [messageError, setMessageError] = useState('');
  const announceTimerRef = useRef(null);

  useEffect(() => {
    clearLegacyChatState(CHAT_LEGACY_STORAGE_KEYS);
  }, []);

  useEffect(() => {
    saveChatState(CHAT_STORAGE_KEY, { rooms, activeRoomId });
  }, [rooms, activeRoomId]);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const announceStatus = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setStatusMessage('');
    announceTimerRef.current = setTimeout(() => {
      setStatusMessage(message);
    }, CHAT_ANNOUNCE_DELAY_MS);
  };

  const activeRoom = useMemo(
    () => rooms.find((room) => room.id === activeRoomId) || null,
    [rooms, activeRoomId]
  );

  const createRoom = (event) => {
    event.preventDefault();
    const normalized = newRoomName.trim();
    if (!normalized) {
      setRoomError('Вкажіть назву кімнати.');
      return;
    }

    const id = buildRoomId(normalized);
    if (rooms.some((room) => room.id === id)) {
      setRoomError('Кімната з такою назвою вже існує.');
      announceStatus('Кімната з такою назвою вже існує.');
      return;
    }

    const newRoom = { id, name: normalized, messages: [] };
    setRooms((prev) => [...prev, newRoom]);
    setActiveRoomId(id);
    setNewRoomName('');
    setRoomError('');
    announceStatus(`Створено кімнату: ${normalized}`);
  };

  const sendMessage = (event) => {
    event.preventDefault();
    if (!activeRoomId) {
      setMessageError('Спочатку створіть або оберіть кімнату.');
      announceStatus('Спочатку створіть або оберіть кімнату.');
      return;
    }

    const text = messageText.trim();
    const sender = author.trim() || 'Анонім';
    if (!text) {
      setMessageError('Введіть текст повідомлення.');
      return;
    }

    setRooms((prev) =>
      prev.map((room) => {
        if (room.id !== activeRoomId) return room;
        return {
          ...room,
          messages: [
            ...room.messages,
            { id: room.messages.length + 1, author: sender, text, time: formatChatTime() }
          ]
        };
      })
    );

    setMessageText('');
    setMessageError('');
    announceStatus('Ваше повідомлення надіслано.');
  };

  const resetChat = () => {
    setRooms([]);
    setActiveRoomId('');
    setNewRoomName('');
    setMessageText('');
    setRoomError('');
    setMessageError('');
    localStorage.removeItem(CHAT_STORAGE_KEY);
    announceStatus('Чат очищено.');
  };

  const handleNewRoomNameChange = (value) => {
    setNewRoomName(value);
    if (roomError) setRoomError('');
  };

  const handleMessageTextChange = (value) => {
    setMessageText(value);
    if (messageError) setMessageError('');
  };

  return {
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
  };
}
