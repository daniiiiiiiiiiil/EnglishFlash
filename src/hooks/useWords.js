import { useCallback,useEffect,useMemo,useRef,useState } from "react";
import useWordsLocalStorage from "./useWordsLocalStorage";

const useWords = () =>{
    const {
        savedWords,
        saveWords
    }= useWordsLocalStorage()

   const [words, setWords] = useState(() => {
    const savedWords = localStorage.getItem("englishWords");

    if (!savedWords || savedWords === "undefined") {
        return [
        {
            id: 'word-1',
            english: 'apple',
            translation: 'яблоко',
            category: 'noun',
            difficulty: 'easy',
            isLearned: false
        },
        {
            id: 'word-2',
            english: 'book',
            translation: 'книга',
            category: 'noun',
            difficulty: 'easy',
            isLearned: true
        }
        ];
    }

    try {
        return JSON.parse(savedWords);
    } catch (e) {
        console.error( savedWords);
        return [];
    }
    });


    const[newWordTitle,setNewWordTitle] = useState('')
    const[searchQuery,setSearchQuery] = useState('')
    const [newWordEnglish, setNewWordEnglish] = useState('');
    const [newWordTranslation, setNewWordTranslation] = useState('');
    const [newWordCategory, setNewWordCategory] = useState('noun');
    const [newWordDifficulty, setNewWordDifficulty] = useState('easy');
    const newWordInputRef = useRef(null)

    useEffect((words)=>{
        saveWords(words)
    },[words,saveWords])



   const addWord = useCallback((englishWord, translation, category = 'noun', difficulty = 'easy') => {
    if (englishWord.trim().length > 0 && translation.trim().length > 0) {
        const newWord = {
            id: crypto?.randomUUID() ?? Date.now().toString(),
            english: englishWord.trim(),
            translation: translation.trim(),
            category: category,
            difficulty: difficulty,
            isLearned: false,
            addedDate: new Date().toISOString()
        };
        
        setWords(prevWords => [...prevWords, newWord]);
        setNewWordTitle(''); 
        newWordInputRef.current?.focus();
        }   
       }, [newWordEnglish, newWordTranslation, newWordCategory, newWordDifficulty]);

    const deleteWord = useCallback((wordId)=>{
        setWords(prevWords => prevWords.filter(word=> word.id !== wordId))
    },[])

    const toggleWordLearned = (wordId) =>{
        setWords(prevWords => prevWords.map(word=> word.id === wordId ? {...word,isLearned:!word.isLearned}:word)
    ),[]
    }
    const exportWords = useCallback(() => {
        const dataStr = JSON.stringify(words, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'english-words-backup.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, [words]);
    const filteredWords = useMemo(()=>{
        if(!searchQuery.trim()) return words;
        const query = searchQuery.trim().toLowerCase();
        return words.filter(word=>
            word.english.toLowerCase().includes(query) || 
            word.translation.toLowerCase().includes(query) 
        );
    },[words,searchQuery])
    const stats = useMemo(() => {
        const total = words.length;
        const learned = words.filter(word => word.isLearned).length;
        return {
            total,
            learned,
            percentage: total > 0 ? Math.round((learned / total) * 100) : 0
        };
    }, [words]);
    
    return {
        words,
        filteredWords,
        stats,
        newWordEnglish,
        setNewWordEnglish,
        newWordTranslation,
        setNewWordTranslation,
        newWordCategory,
        setNewWordCategory,
        newWordDifficulty,
        setNewWordDifficulty,
        searchQuery,
        setSearchQuery,
        newWordInputRef,
        addWord,
        deleteWord,
        toggleWordLearned,
        exportWords
    };
}
export default useWords