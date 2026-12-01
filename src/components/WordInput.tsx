import { useEffect, useRef, type ChangeEvent, type FormEvent } from "react";
import "./WordInput.css";

interface WordInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isValidating: boolean;
  hasChainError: boolean;
  requiredLetter: string | null;
}

export function WordInput({
  value,
  onChange,
  onSubmit,
  isValidating,
  hasChainError,
  requiredLetter,
}: WordInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isSubmitDisabled = isValidating || !value.trim() || hasChainError;

  useEffect(() => {
    if (!isValidating) {
      inputRef.current?.focus();
    }
  }, [isValidating, requiredLetter]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitDisabled) return;
    onSubmit();
  };

  return (
    <form className="word-input-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="word-input-form__field"
        value={value}
        onChange={handleChange}
        placeholder={
          requiredLetter
            ? `Palabra que comienza con "${requiredLetter.toUpperCase()}"`
            : "Escribí una palabra"
        }
        readOnly={isValidating}
        autoFocus
        autoComplete="off"
      />
      <button
        type="submit"
        className="word-input-form__button"
        disabled={isSubmitDisabled}
      >
        {isValidating ? "Validando..." : "Enviar"}
      </button>
    </form>
  );
}