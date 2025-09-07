import React, { useState } from "react";

const options = [
  { value: "0", label: "0 minutes" },
  { value: "5", label: "5 minutes" },
  { value: "10", label: "10 minutes" },
];

function PrepTimeDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const toggleOpen = () => setOpen(!open);
  const onSelect = (value) => {
    setSelected(value);
    setOpen(false);
  };
  const onClear = () => {
    setSelected(null);
    setOpen(false);
  };

  return (
    <div className="dropdown">
      <button
        className={`dropdown-btn ${selected ? "selected" : ""}`}
        onClick={toggleOpen}
        type="button"
      >
        {selected ? options.find((o) => o.value === selected)?.label : "Prep Time"}{" "}
        <span className="arrow">▼</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <label key={option.value} className="dropdown-item">
              <input
                type="radio"
                name="prep-time"
                value={option.value}
                checked={selected === option.value}
                onChange={() => onSelect(option.value)}
              />
              {option.label}
            </label>
          ))}
          <button className="clear-btn" onClick={onClear} type="button">
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

export default PrepTimeDropdown;
