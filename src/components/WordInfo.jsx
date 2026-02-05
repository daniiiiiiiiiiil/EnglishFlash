import Button from "./Button"

const WordInfo = (props) =>{
    const {
        classDivinfo= "dictionary__info",
        classDivTotalWords="dictionary__total-words",
        classDivLearnedWords="dictionary__learned-words",
        labelTotal="Total words:",
        labelLeraned="Learned:",
        numTotal,
        numLearned
    }= props
   return(
      <div className={classDivinfo}>
        <div className={classDivTotalWords}>
          {labelTotal} <span>{numTotal}</span>
        </div>
        <div className={classDivLearnedWords}>
          {labelLeraned} <span>{numLearned}</span>
        </div>
        <Button className="dictionary__export-button" type="button" label="Export"></Button>
      </div>
   )
}
export default WordInfo