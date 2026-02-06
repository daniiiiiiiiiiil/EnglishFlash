import Button from "./Button"
import { useState, useEffect } from "react";

const FlashCard = (props) => {
    const {
        classDiveFlashcards = "dictionary__flashcards",
        classH2Subtitle = "dictionary__subtitle",
        classNameDivFlashcard = "flashcard",
        classNameDivFlashcardFront = "flashcard__front",
        classNameDivWord = "flashcard__word",
        classNameDivBack = "flashcard__back",
        classNameDivTranslation = "flashcard__translation",
        classNameDivExample = "flashcard__example",
        labelFlash = "Flashcards",
        labelWord,
        labelTranslation,
        labelExample,
        onFlip,
        isFlipped: externalIsFlipped, 
        onFlipChange 
    } = props;
    
    const [internalIsFlipped, setInternalIsFlipped] = useState(false);
    
    const isFlipped = externalIsFlipped !== undefined ? externalIsFlipped : internalIsFlipped;
    
    const handleFlip = () => {
        const newFlippedState = !isFlipped;
        if (externalIsFlipped === undefined) {
            setInternalIsFlipped(newFlippedState);
        }
        if (onFlip) {
            onFlip(newFlippedState);
        }
        if (onFlipChange) {
            onFlipChange(newFlippedState);
        }
    };
    
    useEffect(() => {
        if (externalIsFlipped === undefined) {
            setInternalIsFlipped(false);
        }
    }, [labelWord, labelTranslation, externalIsFlipped]);
    
    return (
      <div className={classDiveFlashcards}>
        <h2 className={classH2Subtitle}>{labelFlash}</h2>
        <div 
          className={`${classNameDivFlashcard} ${isFlipped ? 'flipped' : ''}`}
          onClick={handleFlip}
          style={{ cursor: 'pointer' }}
        >
          <div className={classNameDivFlashcardFront}>
            <div className={classNameDivWord}>{labelWord}</div>
            <Button 
              className="flashcard__flip-button" 
              type="button" 
              label={isFlipped ? "Show Front" : "Show Back"}
              onClick={(e) => {
                e.stopPropagation();
                handleFlip();
              }}
            />
          </div>
          <div className={classNameDivBack}>
            <div className={classNameDivTranslation}>{labelTranslation}</div>
            <div className={classNameDivExample}>{labelExample}</div>
          </div>
        </div>
      </div>
    );
}

export default FlashCard;