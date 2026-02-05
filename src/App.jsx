import React from 'react';
import './styles/fonts.css';
import './styles/components/button.css';
import './styles/components/dictionary.css';
import './styles/components/field.css';
import './styles/components/flashcard.css';
import './styles/components/word-item.css';

const App = () => {
  return (
    <div className="dictionary">
      <h1 className="dictionary__title">EnglishFlash</h1>
      
      {/* Форма добавления слова */}
      <form className="dictionary__form">
        <div className="dictionary__field field">
          <label className="field__label" htmlFor="english-word">
            English word
          </label>
          <input
            className="field__input"
            id="english-word"
            placeholder=" "
            autoComplete="off"
          />
        </div>
        <div className="dictionary__field field">
          <label className="field__label" htmlFor="translation">
            Translation
          </label>
          <input
            className="field__input"
            id="translation"
            placeholder=" "
            autoComplete="off"
          />
        </div>
        <button className="button" type="submit">Add word</button>
      </form>
      
      {/* Форма поиска */}
      <form className="dictionary__form">
        <div className="dictionary__field field">
          <label className="field__label" htmlFor="search-word">
            Search word
          </label>
          <input
            className="field__input"
            id="search-word"
            placeholder=" "
            autoComplete="off"
            type="search"
          />
        </div>
      </form>
      
      {/* Информация о словаре */}
      <div className="dictionary__info">
        <div className="dictionary__total-words">
          Total words: <span>0</span>
        </div>
        <div className="dictionary__learned-words">
          Learned: <span>0</span>
        </div>
        <button className="dictionary__export-button" type="button">Export</button>
      </div>
      
      {/* Список слов */}
      <ul className="dictionary__list">
        {/* Слово 1 */}
        <li className="dictionary__item word-item">
          <div className="word-item__content">
            <div className="word-item__main">
              <span className="word-item__english">apple</span>
              <span className="word-item__translation">яблоко</span>
            </div>
            <div className="word-item__meta">
              <span className="word-item__category">noun</span>
              <span className="word-item__difficulty">easy</span>
            </div>
          </div>
          <div className="word-item__controls">
            <input
              className="word-item__checkbox"
              id="word-1"
              type="checkbox"
              checked
            />
            <label className="word-item__label" htmlFor="word-1">
              Learned
            </label>
            <button
              className="word-item__delete-button"
              aria-label="Delete"
              title="Delete"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="#757575"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </li>
        
        {/* Слово 2 */}
        <li className="dictionary__item word-item">
          <div className="word-item__content">
            <div className="word-item__main">
              <span className="word-item__english">perseverance</span>
              <span className="word-item__translation">настойчивость</span>
            </div>
            <div className="word-item__meta">
              <span className="word-item__category">noun</span>
              <span className="word-item__difficulty">hard</span>
            </div>
          </div>
          <div className="word-item__controls">
            <input
              className="word-item__checkbox"
              id="word-2"
              type="checkbox"
            />
            <label className="word-item__label" htmlFor="word-2">
              Learned
            </label>
            <button
              className="word-item__delete-button"
              aria-label="Delete"
              title="Delete"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="#757575"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </li>
      </ul>
      
      {/* Карточки для изучения */}
      <div className="dictionary__flashcards">
        <h2 className="dictionary__subtitle">Flashcards</h2>
        <div className="flashcard">
          <div className="flashcard__front">
            <div className="flashcard__word">hello</div>
            <button className="flashcard__flip-button">Flip</button>
          </div>
          <div className="flashcard__back">
            <div className="flashcard__translation">привет</div>
            <div className="flashcard__example">Hello, how are you?</div>
          </div>
        </div>
      </div>
      
      {/* Практика */}
      <div className="dictionary__practice">
        <h2 className="dictionary__subtitle">Practice</h2>
        <div className="practice__exercise">
          <p className="practice__question">Translate: "book"</p>
          <div className="practice__answers">
            <button className="practice__answer">книга</button>
            <button className="practice__answer">ручка</button>
            <button className="practice__answer">стол</button>
            <button className="practice__answer">окно</button>
          </div>
        </div>
      </div>
      
      {/* Сообщение при пустом списке */}
      <div className="dictionary__empty-message"></div>
    </div>
  );
};

export default App;