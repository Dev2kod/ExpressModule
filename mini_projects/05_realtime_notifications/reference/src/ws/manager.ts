import { WebSocket } from 'ws';

export class RoomManager {
  private rooms = new Map<string, Set<WebSocket>>();

  join(room: string, socket: WebSocket): void {
    let set = this.rooms.get(room);
    if (!set) {
      set = new Set();
      this.rooms.set(room, set);
    }
    set.add(socket);
    socket.on('close', () => {
      this.rooms.get(room)?.delete(socket);
      if (this.rooms.get(room)?.size === 0) this.rooms.delete(room);
    });
  }

  broadcast(room: string, data: string): number {
    const set = this.rooms.get(room);
    if (!set) return 0;
    let n = 0;
    for (const s of set) {
      if (s.readyState === WebSocket.OPEN) {
        s.send(data);
        n++;
      }
    }
    return n;
  }

  summary(): Array<{ channel: string; subscribers: number }> {
    return [...this.rooms.entries()].map(([channel, set]) => ({
      channel,
      subscribers: set.size,
    }));
  }
}
