import Button from "./Button"

const PracticeSection = (props) =>{
    const{
        classDivPractice = "dictionary__practice",
        classSubtitle = "dictionary__subtitle",
        classDivExercise = "practice__exercise",
        classQuestion = "practice__question",
        classDivAnswers = "practice__answers",
        labelSubtitle = "Practice",
        labelTranslate = "Translate:",
        labelWord,
    }=props
    return(
      <div className={classDivPractice}>
        <h2 className={classSubtitle}>{labelSubtitle}</h2>
        <div className={classDivExercise}>
          <p className={classQuestion}>{labelTranslate} {labelWord}</p>
          <div className={classDivAnswers}>
            <Button className="practice__answer" label="книга"></Button>
            <Button className="practice__answer" label="ручка"></Button>
            <Button className="practice__answer" label="стол"></Button>
            <Button className="practice__answer" label="окно"></Button>
          </div>
        </div>
      </div>
      )
    
}
export default PracticeSection