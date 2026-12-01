import { calculateWordScore } from "../utils/wordRules";
import "./WordChain.css";

interface WordChainProps {
  words: string[];
  title: string;
  emptyMessage: string;
}

export function WordChain({ words, title, emptyMessage }: WordChainProps) {
  return (
    <div className="word-chain">
      <h2 className="word-chain__title">{title}</h2>
      {words.length === 0 ? (
        <p className="word-chain__empty">{emptyMessage}</p>
      ) : (
        <ol className="word-chain__list">
          {words.map((word, index) => (
            <li key={`${word}-${index}`} className="word-chain__item">
              <span className="word-chain__word">{word}</span>
              <span className="word-chain__points">
                +{calculateWordScore(word)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}