import Button from "./Button"

const WordList = (props) => {
    const{
        classul="dictionary__list",
        classli="dictionary__item word-item",
        classDivContent = "word-item__content",
        classDivMain = "word-item__main",
        classDivMeta = "word-item__meta",
        classDivControls = "word-item__controls",
        classSpanEnglish = "word-item__english",
        classSpanTranslation = "word-item__translation",
        classSpanCategory = "word-item__category",
        classSpanDifficulty = "word-item__difficulty",
        classCheckbox = "word-item__checkbox",
        labelItem = "word-item__label",
        labelEnglish,
        labelTranslation,
        labelCategory,
        labelDifficulty,
        id,
        type = "checkbox",
        htmlFor="word-1",
        width="20",
        height="20",
        viewBox="0 0 20 20",
        fill="none",
        xmlns="http://www.w3.org/2000/svg",
        d="M15 5L5 15M5 5L15 15",
        stroke="#757575",
        strokeWidth="2",
        strokeLinecap="round",
        strokeLinejoin="round",
        isLearned = false,
        onToggleLearned,
        onDelete
    }=props
    const handleCheckboxChange = () => {
        if (onToggleLearned) {
            onToggleLearned();
        }
    }
    
    const handleDelete = () => {
        if (onDelete) {
            onDelete();
        }
    }
     return(
    <ul className={classul}>
        <li className={classli}>
          <div className={classDivContent}>
            <div className={classDivMain}>
              <span className={classSpanEnglish}>{labelEnglish}</span>
                <span style={{ margin: "0 5px" }}>—</span>
              <span className={classSpanTranslation}>{labelTranslation}</span>
            </div>
            <div className={classDivMeta}>
              <span className={classSpanCategory}>{labelCategory}</span>
              <span className={classSpanDifficulty}>{labelDifficulty}</span>
            </div>
          </div>
          <div className={classDivControls}>
            <input
              className={classCheckbox}
              id={id}
              type={type}
              checked={isLearned}
              onChange={handleCheckboxChange}
            />
            <label className={labelItem} htmlFor={htmlFor || id}>
              Learned
            </label>
            <Button
              className="word-item__delete-button"
              aria-label="Delete"
              title="Delete"
              label="Delete"
              onClick={handleDelete}
            >
              <svg
                width={width}
                height={height}
                viewBox={viewBox}
                fill={fill}
                xmlns={xmlns}
              >
                <path
                  d={d}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap={strokeLinecap}
                  strokeLinejoin={strokeLinejoin}
                />
              </svg>
            </Button>
          </div>
        </li>
      </ul>
    )
}

export default WordList