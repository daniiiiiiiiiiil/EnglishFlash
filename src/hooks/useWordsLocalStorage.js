const useWordsLocalStorage = () => {
  const savedWords = localStorage.getItem("englishWords");

  const saveWords = (words) => {
    if (!words) return;
    localStorage.setItem("englishWords", JSON.stringify(words));
  };

  return {
    savedWords:
      savedWords && savedWords !== "undefined"
        ? JSON.parse(savedWords)
        : [],
    saveWords
  };
};

export default useWordsLocalStorage;
