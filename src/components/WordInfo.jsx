import Button from "./Button"

const WordInfo = (props) =>{
    const {
        classDivinfo= "dictionary__info",
        classDivTotalWords="dictionary__total-words",
        classDivLearnedWords="dictionary__learned-words",
        labelTotal="Total words:",
        labelLeraned="Learned:",
        numTotal,
        numLearned,
        onExport
    }= props
    
    const handleExport = () => {
        if (onExport) {
            onExport();
        } else {
            const data = JSON.stringify({ total: numTotal, learned: numLearned }, null, 2);
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'english-words-stats.json';
            a.click();
            URL.revokeObjectURL(url);
        }
    }
    
    return(
      <div className={classDivinfo}>
        <div className={classDivTotalWords}>
          {labelTotal} <span>{numTotal}</span>
        </div>
        <div className={classDivLearnedWords}>
          {labelLeraned} <span>{numLearned}</span>
        </div>
        <Button 
            className="dictionary__export-button" 
            type="button" 
            label="Export" 
            onClick={handleExport}
        />
      </div>
   )
}
export default WordInfo