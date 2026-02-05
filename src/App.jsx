import React from 'react';
import './styles/fonts.css';
import './styles/components/button.css';
import './styles/components/dictionary.css';
import './styles/components/field.css';
import './styles/components/flashcard.css';
import './styles/components/word-item.css';
import Button from './components/Button';
import SearchWordForm from './components/SearchWordForm';
import AddWordForm from './components/AddWordForm';
import WordInfo from './components/WordInfo';
import WordList from './components/WordList';
import FlashCard from './components/Flashcard';
import PracticeSection from './components/PracticeSection';
import PracticeSectionNull from './components/PracticeSectionNull';
const App = () => {


  return (
    <div className="dictionary">
      <h1 className="dictionary__title">EnglishFlash</h1>
      
      {/* Форма добавления слова */}
      <AddWordForm
      htmlFor1="english-word"
      htmlFor2="translation"
      label1="English word"
      label2="Translation"
      />
      
      
      {/* Форма поиска */}
      <SearchWordForm
      htmlFor="search-word"
      id="search-word"
      label="Search word"
    />

      
      {/* Информация о словаре */}
      <WordInfo
        numTotal="0"
        numLearned="0"
      />
      
      {/* Список слов */}
      <WordList
        labelEnglish="apple"
        labelTranslation="яблоко"
        labelCategory="noun"
        labelDifficulty="easy"
        id="word-1"
      />
      

      
      {/* Карточки для изучения */}
      <FlashCard
        labelWord="hello"
        labelTranslation="привет"
        labelExample="Hello, how are you?"
      />
      
      {/* Практика */}
      <PracticeSection
        labelWord="book"
      />
      {/* Сообщение при пустом списке */}
      <PracticeSectionNull/>
    </div>
  );
};

export default App;