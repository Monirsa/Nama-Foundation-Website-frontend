// store/index.js
import { mockEvents, mockCommands } from "./mockData";

/**
 * Simple in-memory store (no persistence).
 * Exposes the same API as your TS version.
 */
class Store {
  constructor() {
    this.events = [...mockEvents];
    this.commands = [...mockCommands];
  }

  // ----- Events -----
  /** @returns {Array} */
  getEvents() {
    return [...this.events];
  }

  /** @param {string} id */
  getEvent(id) {
    return this.events.find((event) => event.id === id);
  }

  /**
   * @param {Object} event  // same shape as Event but without id & updatedAt
   * @returns {Object} new event
   */
  createEvent(event) {
    const newEvent = {
      ...event,
      id: Date.now().toString(),
      updatedAt: new Date().toISOString(),
    };
    this.events.unshift(newEvent);
    return newEvent;
  }

  /**
   * @param {string} id
   * @param {Object} updates
   * @returns {Object|null}
   */
  updateEvent(id, updates) {
    const index = this.events.findIndex((e) => e.id === id);
    if (index === -1) return null;

    this.events[index] = {
      ...this.events[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return this.events[index];
  }

  /** @param {string} id */
  deleteEvent(id) {
    const index = this.events.findIndex((e) => e.id === id);
    if (index === -1) return false;
    this.events.splice(index, 1);
    return true;
  }

  /** @param {string[]} ids */
  deleteEvents(ids) {
    let deletedCount = 0;
    ids.forEach((id) => {
      if (this.deleteEvent(id)) deletedCount++;
    });
    return deletedCount;
  }

  // ----- Commands -----
  /** @returns {Array} */
  getCommands() {
    return [...this.commands];
  }

  /**
   * @param {Object} command  // same shape as Command but without id
   * @returns {Object} new command
   */
  createCommand(command) {
    const newCommand = {
      ...command,
      id: Date.now().toString(),
    };
    this.commands.unshift(newCommand);
    return newCommand;
  }

  // ----- Utilities -----
  /** @param {string} name */
  generateSlug(name) {
    return String(name)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  }

  /**
   * @param {string} slug
   * @param {string} [excludeId]
   */
  isSlugUnique(slug, excludeId) {
    return !this.events.some(
      (event) => event.eventSlug === slug && event.id !== excludeId
    );
  }
}

export const store = new Store();
