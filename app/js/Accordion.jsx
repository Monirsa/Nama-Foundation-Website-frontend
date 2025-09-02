"use client";

import { useState } from "react";

/**
 * Props:
 *  - items: [{ title: string, content: JSX|string }]
 *  - defaultOpen: number | null  (index to open at start, or null for none)
 */
export default function Accordion({ items = [], defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(
    typeof defaultOpen === "number" ? defaultOpen : -1
  );

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? -1 : i)); // same as your JS: close if open, else open and close others
  };

  return (
    <div className="ul-accordion">
      {items.map((item, i) => {
        const isOpen = i === openIndex;
        return (
          <div
            key={i}
            className={`ul-single-accordion-item ${isOpen ? "open" : ""}`}
          >
            <button
              type="button"
              className="ul-single-accordion-item__header"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
            >
              <div className="left">
                <h3 className="ul-single-accordion-item__title">{item.title}</h3>
              </div>
              <span className="icon"><i className="flaticon-next" /></span>
            </button>

            {isOpen && (
              <div className="ul-single-accordion-item__body">
                {typeof item.content === "string" ? <p>{item.content}</p> : item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
