export function formatChatTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function buildRoomId(name) {
  return name.toLowerCase().replace(/\s+/g, '-');
}
