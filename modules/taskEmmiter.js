// Pequeño EventEmitter para comunicaciones entre módulos
export class EventEmitter {
  constructor() {
    this.listeners = Object.create(null);
  }

  on(event, fn) {
    (this.listeners[event] ??= []).push(fn);
    return () => this.off(event, fn);
  }

  off(event, fn) {
    const arr = this.listeners[event];
    if (!arr) return;
    const idx = arr.indexOf(fn);
    if (idx >= 0) arr.splice(idx, 1);
  }

  emit(event, data) {
    const arr = this.listeners[event];
    if (!arr) return;
    // copy to avoid modifications during iteration
    arr.slice().forEach((fn) => {
      try {
        fn(data);
      } catch (e) {
        // avoid breaking other listeners
        console.error(`Emitter listener error for ${event}:`, e);
      }
    });
  }
}

export const taskEmitter = new EventEmitter();
