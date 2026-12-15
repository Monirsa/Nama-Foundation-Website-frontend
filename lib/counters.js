// Shared helpers for the homepage impact counters ("The Number That Counts").
import {
  faBook,
  faBuilding,
  faCalendarDays,
  faGlobe,
  faGraduationCap,
  faHandHoldingHeart,
  faHandshake,
  faHeart,
  faSchool,
  faSeedling,
  faUsers,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";

/** Icon keys the backend accepts (ImpactCounter::ICONS), with a friendly name for the admin. */
export const COUNTER_ICONS = {
  school: { icon: faSchool, name: "School" },
  "graduation-cap": { icon: faGraduationCap, name: "Graduation cap" },
  users: { icon: faUsers, name: "Group of people" },
  seedling: { icon: faSeedling, name: "Seedling" },
  "user-tie": { icon: faUserTie, name: "Professional" },
  building: { icon: faBuilding, name: "Building" },
  globe: { icon: faGlobe, name: "Globe" },
  handshake: { icon: faHandshake, name: "Handshake" },
  book: { icon: faBook, name: "Book" },
  heart: { icon: faHeart, name: "Heart" },
  calendar: { icon: faCalendarDays, name: "Calendar" },
  "hand-holding-heart": { icon: faHandHoldingHeart, name: "Helping hand" },
};

export const counterIcon = (key) => (COUNTER_ICONS[key] || COUNTER_ICONS.school).icon;

/** Shown if the API cannot be reached, so the homepage never shows an empty section. */
export const DEFAULT_COUNTERS = [
  { id: "d1", label: "School Students", value: 112784, suffix: "+", icon: "school", group: "Education" },
  { id: "d2", label: "University Students", value: 7257, suffix: "+", icon: "graduation-cap", group: "Education" },
  { id: "d3", label: "School Employees", value: 6189, suffix: "+", icon: "users", group: "Education" },
  { id: "d4", label: "Schools", value: 200, suffix: "+", icon: "school", group: "Education" },
  { id: "d5", label: "Community Youth Projects", value: 780, suffix: "+", icon: "seedling", group: "Community" },
  { id: "d6", label: "NPO and Government Staff", value: 1228, suffix: "+", icon: "user-tie", group: "Community" },
  { id: "d7", label: "NPOs - Non-Profit Organizations", value: 200, suffix: "+", icon: "building", group: "Community" },
];

export const formatCount = (value) => Number(value || 0).toLocaleString("en-US");

/** Groups counters by their group name, keeping the admin's order. */
export const groupCounters = (counters) => {
  const groups = [];
  const byName = new Map();
  counters.forEach((c) => {
    const name = c.group || "Other";
    if (!byName.has(name)) {
      byName.set(name, { name, items: [] });
      groups.push(byName.get(name));
    }
    byName.get(name).items.push(c);
  });
  return groups;
};
