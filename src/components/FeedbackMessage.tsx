import "./FeedbackMessage.css";

interface FeedbackMessageProps {
  message: string | null;
}

export function FeedbackMessage({ message }: FeedbackMessageProps) {
  if (!message) return null;

  return (
    <p className="feedback-message" role="alert">
      {message}
    </p>
  );
}