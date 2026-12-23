"use client";

import { useState } from "react";

/**
 * The publication's date: type it (YYYY-MM-DD, or YYYY-MM / YYYY when only
 * that is known) or pick a day from the calendar. Either way the value stays
 * editable. Sends the text under `name`; checked again on the server.
 */
export default function DateField({ id, name, defaultValue }: { id: string; name: string; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  const isFullDate = /^\d{4}-\d{2}-\d{2}$/.test(value);

  return (
    <div className="admin-field">
      <label htmlFor={id}>Date</label>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="YYYY-MM-DD"
          pattern="\d{4}(-\d{2}(-\d{2})?)?"
          aria-describedby={`${id}-help`}
          style={{ flex: 1, minWidth: 0 }}
        />
        {/* no `name`: it only fills in the text field beside it */}
        <input
          type="date"
          aria-label="Pick the date from a calendar"
          value={isFullDate ? value : ""}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <small id={`${id}-help`} className="admin-help">
        Pick a day, or type it. Use YYYY-MM or YYYY if only the month or year is known. You can change it any time.
      </small>
    </div>
  );
}
