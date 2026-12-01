"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Search } from "lucide-react";

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
  badgeColor?: "blue" | "amber" | "emerald" | "slate" | "purple";
  group?: string;
  icon?: React.ReactNode;
}

interface CustomDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  icon?: React.ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  ariaLabel?: string;
}

export default function CustomDropdown({
  value,
  onChange,
  options,
  placeholder = "Pilih opsi...",
  icon,
  searchable = false,
  searchPlaceholder = "Cari opsi...",
  disabled = false,
  className = "",
  buttonClassName = "",
  menuClassName = "",
  ariaLabel = "Pilihan dropdown",
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEsc);
      if (searchable && searchInputRef.current) {
        setTimeout(() => searchInputRef.current?.focus(), 50);
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, searchable]);

  const selectedOption = options.find((opt) => opt.value === value);

  // Filter options if searchable
  const filteredOptions = searchable && searchTerm.trim()
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (opt.sublabel && opt.sublabel.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (opt.badge && opt.badge.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (opt.group && opt.group.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : options;

  // Group options if group property exists
  const grouped: { [groupName: string]: DropdownOption[] } = {};
  const ungrouped: DropdownOption[] = [];

  filteredOptions.forEach((opt) => {
    if (opt.group) {
      if (!grouped[opt.group]) grouped[opt.group] = [];
      grouped[opt.group].push(opt);
    } else {
      ungrouped.push(opt);
    }
  });

  const getBadgeStyle = (color?: string) => {
    switch (color) {
      case "blue":
        return "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-cyan-300 border border-blue-200 dark:border-blue-800";
      case "amber":
        return "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800";
      case "emerald":
        return "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700";
    }
  };

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
          isOpen
            ? "border-blue-900 dark:border-blue-700 ring-2 ring-blue-900/20 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 text-slate-900 dark:text-white hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${buttonClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1 text-left">
          {icon && <div className="shrink-0 text-slate-500 dark:text-slate-400">{icon}</div>}
          {selectedOption ? (
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="font-bold text-slate-900 dark:text-white truncate">
                {selectedOption.label}
              </span>
              {selectedOption.badge && (
                <span className={`hidden sm:inline-block shrink-0 px-2 py-0.5 rounded text-[10px] font-bold ${getBadgeStyle(selectedOption.badgeColor)}`}>
                  {selectedOption.badge}
                </span>
              )}
            </div>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 font-normal truncate">{placeholder}</span>
          )}
        </div>
        <ChevronDown
          className={`size-4 text-slate-400 transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-blue-900 dark:text-blue-400" : ""
          }`}
        />
      </button>

      {/* Floating Menu Popover */}
      {isOpen && (
        <div
          className={`absolute left-0 z-50 mt-1.5 min-w-[320px] max-w-[420px] w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${menuClassName}`}
        >
          {/* Search Box if Searchable */}
          {searchable && (
            <div className="p-2 border-b border-slate-100 dark:border-slate-800">
              <div className="relative">
                <Search className="size-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-900"
                />
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-400 dark:text-slate-500">
                Tidak ada opsi yang cocok
              </div>
            ) : (
              <>
                {/* Ungrouped items */}
                {ungrouped.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={`w-full px-3.5 py-2.5 text-left text-xs transition-colors flex items-start justify-between gap-2.5 cursor-pointer ${
                        isSelected
                          ? "bg-blue-50/90 dark:bg-blue-950/70 text-blue-950 dark:text-cyan-300 font-bold"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                            <span>{opt.label}</span>
                          </div>
                          {opt.badge && (
                            <span className={`shrink-0 px-2 py-0.5 rounded text-[9px] font-bold ${getBadgeStyle(opt.badgeColor)}`}>
                              {opt.badge}
                            </span>
                          )}
                        </div>
                        {opt.sublabel && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug font-normal">
                            {opt.sublabel}
                          </div>
                        )}
                      </div>
                      {isSelected && <Check className="size-4 text-blue-900 dark:text-cyan-400 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}

                {/* Grouped items */}
                {Object.entries(grouped).map(([groupTitle, groupItems]) => (
                  <div key={groupTitle} className="pt-1.5 first:pt-0">
                    <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between">
                      <span>{groupTitle}</span>
                      <span className="text-[9px] font-mono font-normal">({groupItems.length})</span>
                    </div>
                    <div>
                      {groupItems.map((opt) => {
                        const isSelected = opt.value === value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => handleSelect(opt.value)}
                            className={`w-full px-3.5 py-2.5 text-left text-xs transition-colors flex items-start justify-between gap-2.5 cursor-pointer ${
                              isSelected
                                ? "bg-blue-50/90 dark:bg-blue-950/70 text-blue-950 dark:text-cyan-300 font-bold"
                                : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                                  {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                                  <span>{opt.label}</span>
                                </div>
                                {opt.badge && (
                                  <span className={`shrink-0 px-2 py-0.5 rounded text-[9px] font-bold ${getBadgeStyle(opt.badgeColor)}`}>
                                    {opt.badge}
                                  </span>
                                )}
                              </div>
                              {opt.sublabel && (
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug font-normal">
                                  {opt.sublabel}
                                </div>
                              )}
                            </div>
                            {isSelected && <Check className="size-4 text-blue-900 dark:text-cyan-400 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
