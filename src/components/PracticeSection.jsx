import Button from "./Button"
import { useState } from "react"
import usePracticeStats from "../hooks/usePracticeStats";

const PracticeSection = (props) => {
    const {
        classDivPractice = "dictionary__practice",
        classSubtitle = "dictionary__subtitle",
        classDivExercise = "practice__exercise",
        classQuestion = "practice__question",
        classDivAnswers = "practice__answers",
        classAddOptions = "practice__add-options",
        classOptionItem = "practice__option-item",
        classOptionInput = "practice__option-input",
        classCheckbox = "practice__option-checkbox",
        classOptionLabel = "practice__option-label",
        classWordInfo = "practice__word-info",
        classOptionsActions = "practice__options-actions",
        classOptionsToggle = "practice__options-toggle",
        classStats = "practice__stats",
        classResult = "practice__result",
        classEmpty = "practice__empty",
        classAnswerBtn = "practice__answer-btn",
        classCorrect = "correct",
        classIncorrect = "incorrect",
        classResultCorrect = "result-correct",
        classResultIncorrect = "result-incorrect",
        classTryAgainBtn = "try-again-btn",
        classAddOptionBtn = "add-option-btn",
        classDoneOptionsBtn = "done-options-btn",
        classToggleOptionsBtn = "toggle-options-btn",
        classOptionRemove = "practice__option-remove",
        labelSubtitle = "Practice",
        labelTranslate = "Translate:",
        labelHideOptions = "Hide Options",
        labelAddOptions = "Add Answer Options",
        labelAddOption = "+ Add Option",
        labelDone = "Done",
        labelWordText = "Word:",
        labelCorrectText = "Correct:",
        labelYourAnswer = "Your answer:",
        labelCorrectAnswer = "Correct:",
        labelTryAgain = "Try Again",
        labelNoWords = "No words to practice yet.",
        labelAddWords = "Add words to your dictionary first.",
        labelCorrectMessage = "Correct!",
        labelIncorrectMessage = "Incorrect!",
        labelOptionPlaceholder = "Enter answer...",
        labelAddOptionsTitle = "Add Answer Options",
        typeCheck = "checkbox",
        typeText = "text",
        labelWord,
        correctTranslation,
        wordId,
        onAnswerSelect
    } = props;
    
    const {
        options,
        practiceAnswers,
        selectedAnswer,
        practiceStats,
        accuracyPercentage,
        handleOptionChange,
        handleCheckboxChange,
        addNewOption,
        removeOption,
        handleAnswerClick,
        resetPractice,
        currentCorrectAnswer
    } = usePracticeStats(wordId, correctTranslation); 
    
    const [isAddingOptions, setIsAddingOptions] = useState(false);
    
    return (
      <div className={classDivPractice}>
        <h2 className={classSubtitle}>{labelSubtitle}</h2>
        
        {/* Статистика */}
        <div className={classStats}>
          <span>Attempts: {practiceStats.totalAttempts}</span>
          <span>Correct: {practiceStats.correctAttempts}</span>
          <span>Accuracy: {accuracyPercentage}%</span>
        </div>
        
        {/* Кнопка для добавления вариантов */}
        <div className={classOptionsToggle}>
          <Button 
            label={isAddingOptions ? labelHideOptions : labelAddOptions}
            onClick={() => setIsAddingOptions(!isAddingOptions)}
            className={classToggleOptionsBtn}
          />
        </div>
        
        {/* Форма добавления вариантов */}
        {isAddingOptions && (
          <div className={classAddOptions}>
            <h3>{labelAddOptionsTitle}</h3>
            
            <div className={classWordInfo}>
              <p>{labelWordText} <strong>{labelWord}</strong></p>
              <p>{labelCorrectText} <strong>{currentCorrectAnswer}</strong></p>
            </div>
            
            {options.map((option, index) => (
              <div key={option.id} className={classOptionItem}>
                <input
                  type={typeCheck}
                  checked={option.isCorrect}
                  onChange={() => handleCheckboxChange(option.id)}
                  className={classCheckbox}
                />
                <span className={classOptionLabel}>Option {index + 1}:</span>
                <input
                  type={typeText}
                  value={option.text}
                  onChange={(e) => handleOptionChange(option.id, e.target.value)}
                  placeholder={labelOptionPlaceholder}
                  className={classOptionInput}
                />
                <button 
                  onClick={() => removeOption(option.id)}
                  className={classOptionRemove}
                >
                  
                </button>
              </div>
            ))}
            
            <div className={classOptionsActions}>
              <Button 
                label={labelAddOption}
                onClick={addNewOption}
                className={classAddOptionBtn}
              />
              <Button 
                label={labelDone}
                onClick={() => setIsAddingOptions(false)}
                className={classDoneOptionsBtn}
              />
            </div>
          </div>
        )}
        
        {/* Практика с вариантами ответов */}
        <div className={classDivExercise}>
          {labelWord ? (
            <>
              <p className={classQuestion}>
                {labelTranslate} <strong>{labelWord}</strong>
              </p>
              
              <div className={classDivAnswers}>
                {practiceAnswers.map((answer, index) => (
                  <Button 
                    key={index}
                    label={answer}
                    onClick={() => handleAnswerClick(answer, onAnswerSelect)}
                    disabled={!!selectedAnswer}
                    className={`${classAnswerBtn} ${
                      selectedAnswer === answer 
                        ? (answer === currentCorrectAnswer ? classCorrect : classIncorrect)
                        : ''
                    }`}
                  />
                ))}
              </div>
              
              {selectedAnswer && (
                <div className={classResult}>
                  <p className={selectedAnswer === currentCorrectAnswer ? classResultCorrect : classResultIncorrect}>
                    {selectedAnswer === currentCorrectAnswer ? labelCorrectMessage : labelIncorrectMessage}
                  </p>
                  <p>{labelYourAnswer} {selectedAnswer}</p>
                  <p>{labelCorrectAnswer} {currentCorrectAnswer}</p>
                  
                  <Button 
                    label={labelTryAgain}
                    onClick={resetPractice}
                    className={classTryAgainBtn}
                  />
                </div>
              )}
            </>
          ) : (
            <div className={classEmpty}>
              <p>{labelNoWords}</p>
              <p>{labelAddWords}</p>
            </div>
          )}
        </div>
      </div>
    )
}

export default PracticeSection