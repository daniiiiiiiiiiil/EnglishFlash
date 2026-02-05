import Button from "./Button"

const FlashCard = (props) =>{
    const{
        classDiveFlashcards =  "dictionary__flashcards",
        classH2Subtitle = "dictionary__subtitle",
        clasNameDivFlashcard = "flashcard",
        classNameDivFlashcardFront = "flashcard__front",
        classNameDivword = "flashcard__word",
        classNameDivBack = "flashcard__back",
        classNameDivTranslatiom = "flashcard__translation",
        classNameDivExample = "flashcard__example",
        labelFlash = "Flashcards",
        labelWord,
        labelTranslation,
        labelExample
    }=props
    return(
      <div className={classDiveFlashcards}>
        <h2 className={classH2Subtitle}>{labelFlash}</h2>
        <div className={clasNameDivFlashcard}>
          <div className={classNameDivFlashcardFront}>
            <div className= {classNameDivword}>{labelWord}</div>
            <Button className="flashcard__flip-button" type="button" label="Flip"></Button>
          </div>
          <div className={classNameDivBack}>
            <div className= {classNameDivTranslatiom}>{labelTranslation}</div>
            <div className= {classNameDivExample}>{labelExample}</div>
          </div>
        </div>
      </div>
      
    )
}

export default FlashCard