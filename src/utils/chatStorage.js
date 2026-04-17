export function loadChatState(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.rooms)) return null;

    const savedActiveId = typeof parsed.activeRoomId === 'string' ? parsed.activeRoomId : '';
    const activeExists = parsed.rooms.some((room) => room.id === savedActiveId);

    return {
      rooms: parsed.rooms,
      activeRoomId: activeExists ? savedActiveId : parsed.rooms[0]?.id || ''
    };
  } catch {
    return null;
  }
}

export function saveChatState(storageKey, state) {
  const payload = JSON.stringify(state);
  localStorage.setItem(storageKey, payload);
}

export function clearLegacyChatState(keys) {
  keys.forEach((key) => localStorage.removeItem(key));
}
