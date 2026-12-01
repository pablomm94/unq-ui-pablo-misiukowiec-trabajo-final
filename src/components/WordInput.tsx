import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
  } from "react";
  import "./WordInput.css";
  
  interface WordInputProps {
    onSubmitWord: (word: string) => Promise<boolean>;
    onValueChange: (value: string) => void;
    isValidating: boolean;
    hasChainError: boolean;
    requiredLetter: string | null;
  }
  
  export function WordInput({
    onSubmitWord,
    onValueChange,
    isValidating,
    hasChainError,
    requiredLetter,
  }: WordInputProps) {
    const [value, setValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
  
    useEffect(() => {
      inputRef.current?.focus();
    }, [requiredLetter]);
  
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value;
      setValue(nextValue);
      onValueChange(nextValue);
    };
  
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isValidating || !value.trim() || hasChainError) return;
  
      const accepted = await onSubmitWord(value);
      if (accepted) {
        setValue("");
      }
  
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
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
              ? `Empieza con "${requiredLetter.toUpperCase()}"`
              : "Escribí una palabra"
          }
          disabled={isValidating}
          autoFocus
          autoComplete="off"
        />
        <button
          type="submit"
          className="word-input-form__button"
          disabled={isValidating || !value.trim() || hasChainError}
        >
          {isValidating ? "Validando..." : "Enviar"}
        </button>
      </form>
    );
  }