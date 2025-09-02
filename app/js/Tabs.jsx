"use client";
import { useState } from "react";

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <div className="tab-group">
      <div className="tab-buttons">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-nav ${active === tab.id ? "active" : ""}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map(tab => (
        <div
          key={tab.id}
          id={tab.id}
          className={`ul-tab ${active === tab.id ? "active" : ""}`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
