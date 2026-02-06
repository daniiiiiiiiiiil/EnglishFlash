import SearchWordForm from "./SearchWordForm";
import AddWordForm from "./AddWordForm";
import WordInfo from "./WordInfo";
import WordList from "./WordList";
import FlashCard from "./Flashcard";
import PracticeSection from "./PracticeSection";
import PracticeSectionNull from "./PracticeSectionNull";
import useWords from '../hooks/useWords';

const English = () =>{
    const{
        classDivDictionaty = "dictionary",
        classTitle = "dictionary__title",
        labelTitle = "EnglishFlash",
        words,                  
        filteredWords,
        addWord,                  
        deleteWord,              
        toggleWordLearned,        
        stats,                  
        newWordEnglish,           
        setNewWordEnglish,        
        newWordTranslation,      
        setNewWordTranslation,    
        searchQuery,              
        setSearchQuery,
        exportWords   
    }=useWords();
    
    const firstWord = filteredWords.length > 0 ? filteredWords[0] : null;
    
    return (
    <div className={classDivDictionaty}>
      <h1 className={classTitle}>{labelTitle}</h1>
      
      {/* Форма добавления слова */}
      <AddWordForm
        htmlFor1="english-word"
        htmlFor2="translation"
        label1="English word"
        label2="Translation"
        onAddWord={() => addWord(newWordEnglish, newWordTranslation)} 
        englishValue={newWordEnglish}                                
        onEnglishChange={setNewWordEnglish}                           
        translationValue={newWordTranslation}                         
        onTranslationChange={setNewWordTranslation}  
      />
      
      {/* Форма поиска */}
      <SearchWordForm
        htmlFor="search-word"
        id="search-word"
        label="Search word"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      {/* Информация о словаре */}
      <WordInfo
        numTotal={stats.total}
        numLearned={stats.learned}
        onExport={exportWords}
      />
      
      {/* Список слов */}
      <ul className="dictionary__list">
        {filteredWords.map((word) => (
          <WordList
            key={word.id}
            id={word.id}
            htmlFor={word.id}
            labelEnglish={word.english}
            labelTranslation={word.translation}
            labelCategory={word.category}
            labelDifficulty={word.difficulty}
            isLearned={word.isLearned}
            onToggleLearned={() => toggleWordLearned(word.id)}
            onDelete={() => deleteWord(word.id)}
          />
        ))}
      </ul>
      
      {/* Карточки для изучения */}
      {firstWord && (
        <FlashCard
          labelWord={firstWord.english}
          labelTranslation={firstWord.translation}
          labelExample={`Example with ${firstWord.english}`}
        />
      )}
      
      {/* Практика */}
      {firstWord && (
        <PracticeSection
          labelWord={firstWord.english}
          correctTranslation={firstWord.translation}
          onAnswerSelect={(isCorrect) => console.log('Answer selected:', isCorrect)}
        />
      )}
      
      {/* Сообщение при пустом списке */}
      {filteredWords.length === 0 && (
        <PracticeSectionNull message="No words found. Add some words to start learning!" />
      )}
    </div>
  );
}

export default English