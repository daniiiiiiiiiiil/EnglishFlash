import { useState, useEffect, useCallback } from 'react';

const usePracticeStats = (wordId, correctTranslation) => {
    const [options, setOptions] = useState(() => {
        const savedOptions = localStorage.getItem(`practiceOptions_${wordId}`);
        if (savedOptions && savedOptions !== "undefined") {
            try {
                return JSON.parse(savedOptions);
            } catch (e) {
                console.error("Error parsing saved options:", e);
            }
        }
        return [
            { id: 1, text: "книга", isCorrect: false },
            { id: 2, text: "ручка", isCorrect: false },
            { id: 3, text: "стол", isCorrect: false },
            { id: 4, text: "окно", isCorrect: false }
        ];
    });
    
    const [practiceAnswers, setPracticeAnswers] = useState([]);
    
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    
    const [practiceStats, setPracticeStats] = useState({
        totalAttempts: 0,
        correctAttempts: 0,
        lastAttempt: null,
        streak: 0
    });
    
    useEffect(() => {
        if (wordId && options.length > 0) {
            localStorage.setItem(`practiceOptions_${wordId}`, JSON.stringify(options));
        }
    }, [options, wordId]);
    
    useEffect(() => {
        const correctOptions = options.filter(opt => opt.isCorrect);
        const correctAnswer = correctOptions.length > 0 ? correctOptions[0].text : correctTranslation;
        
        const wrongOptions = options
            .filter(opt => !opt.isCorrect && opt.text.trim())
            .map(opt => opt.text);
        
        let allAnswers = [...wrongOptions];
        
        if (correctAnswer) {
            allAnswers.push(correctAnswer);
        }
        
        const defaultAnswers = ["яблоко", "машина", "дом", "солнце", "вода", "огонь", "воздух", "земля"];
        while (allAnswers.length < 4) {
            const randomDefault = defaultAnswers[Math.floor(Math.random() * defaultAnswers.length)];
            if (!allAnswers.includes(randomDefault)) {
                allAnswers.push(randomDefault);
            }
        }
        
        const shuffled = [...allAnswers].sort(() => Math.random() - 0.5).slice(0, 4);
        setPracticeAnswers(shuffled);
    }, [options, correctTranslation]);
    
    const getCorrectAnswer = useCallback(() => {
        const correctOption = options.find(opt => opt.isCorrect);
        return correctOption ? correctOption.text : correctTranslation;
    }, [options, correctTranslation]);
    
    const handleOptionChange = useCallback((id, text) => {
        setOptions(prev => prev.map(opt => 
            opt.id === id ? { ...opt, text } : opt
        ));
    }, []);
    
    const handleCheckboxChange = useCallback((id) => {
        setOptions(prev => prev.map(opt => ({
            ...opt,
            isCorrect: opt.id === id
        })));
    }, []);
    
    const addNewOption = useCallback(() => {
        const newId = options.length > 0 ? Math.max(...options.map(o => o.id)) + 1 : 1;
        setOptions(prev => [...prev, { 
            id: newId, 
            text: "", 
            isCorrect: false 
        }]);
    }, [options]);
    
    const removeOption = useCallback((id) => {
        if (options.length > 1) {
            setOptions(prev => prev.filter(opt => opt.id !== id));
        }
    }, [options]);
    
    const handleAnswerClick = useCallback((answer, onAnswerSelect) => {
        if (selectedAnswer) return;
        setSelectedAnswer(answer);
        const correctAnswer = getCorrectAnswer();
        const isCorrect = answer === correctAnswer;
        setPracticeStats(prev => {
            const newStats = {
                totalAttempts: prev.totalAttempts + 1,
                correctAttempts: prev.correctAttempts + (isCorrect ? 1 : 0),
                lastAttempt: new Date().toISOString(),
                streak: isCorrect ? prev.streak + 1 : 0
            };
            if (wordId) {
                localStorage.setItem(`practiceStats_${wordId}`, JSON.stringify(newStats));
            }
            return newStats;
        });
        
        if (onAnswerSelect) {
            onAnswerSelect(isCorrect);
        }
    }, [selectedAnswer, getCorrectAnswer, wordId]);
    
    const resetPractice = useCallback(() => {
        setSelectedAnswer(null);
        const newOptions = [...options];
        setOptions(newOptions);
    }, [options]);
    
    useEffect(() => {
        if (wordId) {
            const savedStats = localStorage.getItem(`practiceStats_${wordId}`);
            if (savedStats && savedStats !== "undefined") {
                try {
                    setPracticeStats(JSON.parse(savedStats));
                } catch (e) {
                    console.error("Error parsing practice stats:", e);
                }
            }
        }
    }, [wordId]);
    
    const resetStats = useCallback(() => {
        const newStats = {
            totalAttempts: 0,
            correctAttempts: 0,
            lastAttempt: null,
            streak: 0
        };
        setPracticeStats(newStats);
        if (wordId) {
            localStorage.setItem(`practiceStats_${wordId}`, JSON.stringify(newStats));
        }
    }, [wordId]);
    
    const accuracyPercentage = practiceStats.totalAttempts > 0 
        ? Math.round((practiceStats.correctAttempts / practiceStats.totalAttempts) * 100)
        : 0;
    
    return {
        options,
        practiceAnswers,
        selectedAnswer,
        practiceStats,
        accuracyPercentage,
        getCorrectAnswer,
        handleOptionChange,
        handleCheckboxChange,
        addNewOption,
        removeOption,
        handleAnswerClick,
        resetPractice,
        resetStats,
        currentCorrectAnswer: getCorrectAnswer()
    };
};

export default usePracticeStats;