"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function BaseSelect({
  label, // Ditambahkan label untuk opsi yang lebih baik
  options,
  placeholder = "Select an option",
  defaultValue,
  onValueChange,
  className = "",
  disabled = false,
  contentClassName = "",
  field = {}, // Digunakan untuk integrasi form/hook
  isBoolean = false, // Flag untuk menangani Boolean
}) {
  const handleValueChange = (stringValue) => {
    let finalValue = stringValue;

    if (isBoolean) {
      if (stringValue === "true") {
        finalValue = true;
      } else if (stringValue === "false") {
        finalValue = false;
      } else {
        finalValue = undefined;
      }
    }

    if (onValueChange) {
      onValueChange(finalValue);
    }

    if (field.onChange) {
      field.onChange(finalValue);
    }
  };

  const selectValue = isBoolean
    ? field.value === true
      ? "true"
      : field.value === false
        ? "false"
        : ""
    : field.value || "";

  const selectDefaultValue = isBoolean
    ? defaultValue === true
      ? "true"
      : defaultValue === false
        ? "false"
        : ""
    : defaultValue || "";

  return (
    <Select
      value={selectValue}
      defaultValue={selectDefaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
    >
      <SelectTrigger
        className={`w-full ${className} ${!selectValue && "text-foreground"}`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent className={contentClassName}>
        {options.map((option) => (
          <SelectItem
            key={isBoolean ? String(option.value) : option.value}
            value={isBoolean ? String(option.value) : option.value}
            disabled={option?.disabled}
          >
            <p className={`text-xs md:text-sm`}>{option.label}</p>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
