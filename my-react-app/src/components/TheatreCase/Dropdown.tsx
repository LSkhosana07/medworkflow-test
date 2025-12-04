// DROPDOWN COMPONENT

import { useState } from "react";

interface Option {
  label: string;
  icon?: string;
}

interface DropdownProps {
  icon?: string;
  label: string;
  options: Option[];
}

const FILTER_STYLES =
  "flex items-center justify-between w-full border border-gray-400 bg-blue-50 rounded-3xl px-3 py-2";

export default function Dropdown({ icon, label, options }: DropdownProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [current, setCurrent] = useState<string>(label);

  const handleSelect = (opt: Option) => {
    setCurrent(opt.label);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className={FILTER_STYLES}>
        <div className="flex items-center gap-2">
          {icon && <img src={icon} alt={current} className="w-6 h-6" />}
          <span>{current}</span>
        </div>
      </button>

      {open && (
        <div className="absolute mt-2 w-full bg-white shadow-md rounded-xl border border-gray-200 overflow-hidden z-10">
          {options.map((opt, i) => (
            <div
              key={i}
              onClick={() => handleSelect(opt)}
              className="flex items-center gap-2 p-2 hover:bg-blue-100 cursor-pointer"
            >
              {opt.icon && <img src={opt.icon} alt={opt.label} className="w-6 h-6" />}
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
