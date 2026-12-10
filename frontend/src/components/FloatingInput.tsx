import React, { useId } from 'react';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FloatingInput({ label, className = '', ...props }: FloatingInputProps) {
  const generatedId = useId();
  const id = props.id || generatedId;

  return (
    <div className={`relative w-full ${className}`}>
      <input
        {...props}
        id={id}
        className="peer block h-12 w-full appearance-none rounded-sm border border-border bg-white px-3 pb-2 pt-5 text-sm text-foreground focus:border-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
        placeholder=" "
      />
      <label htmlFor={id} className="pointer-events-none absolute left-3 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm text-secondary-text duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75">
        {label}
      </label>
    </div>
  );
}

interface FloatingSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

export function FloatingSelect({ label, options, className = '', ...props }: FloatingSelectProps) {
  const generatedId = useId();
  const id = props.id || generatedId;

  return (
    <div className={`relative w-full ${className}`}>
      <select
        {...props}
        id={id}
        className="peer block h-12 w-full appearance-none rounded-sm border border-border bg-white px-3 pb-2 pt-5 text-sm text-foreground focus:border-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10"
      >
        <option value="" disabled hidden></option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <label htmlFor={id} className="pointer-events-none absolute left-3 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm text-secondary-text duration-300 peer-focus:-translate-y-3 peer-focus:scale-75">
        {label}
      </label>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-secondary-text">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
      </div>
    </div>
  );
}
