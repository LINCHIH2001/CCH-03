
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const quizData = [
    {
        question: '異常事件通報的目的，是找出誰犯錯。',
        options: ['是', '非'],
        correctAnswerIndex: 1,
        explanation: '目的是找出系統問題，預防再發。',
    },
    {
        question: 'AI 可以協助分析異常事件的趨勢與高風險流程。',
        options: ['是', '非'],
        correctAnswerIndex: 0,
        explanation: 'AI 看趨勢，人來做改善',
    },
    {
        question: '事件沒有造成傷害，就不需要回報。',
        options: ['是', '非'],
        correctAnswerIndex: 1,
        explanation: '近失事件是最重要的學習來源。',
    },
    {
        question: '異常事件分析的重點，在於預防類似事件再次發生。',
        options: ['是', '非'],
        correctAnswerIndex: 0,
        explanation: '正確！持續改進是通報文化的核心。',
    },
    {
        question: '異常事件通報的最主要目的為何？',
        options: [
            'A. 追究責任',
            'B. 記錄醫護人員的錯誤',
            'C. 改善系統流程、預防再發生',
            'D. 增加行政文書量',
        ],
        correctAnswerIndex: 2,
        explanation: '通報的核心在於透過系統性的改善，建立更安全的醫療環境。',
    },
    {
        question: '下列何者屬於異常事件？',
        options: [
            'A. 病人跌倒',
            'B. 醫師開錯藥物劑量錯誤',
            'C. 檢查延誤 or 傳送錯誤',
            'D. 以上皆是',
        ],
        correctAnswerIndex: 3,
        explanation: '只要是偏離標準流程 or 可能對病人造成傷害的事件都應通報。',
    },
    {
        question: '依照Just Culture（無責文化）理念，異常事件通報的態度應為：',
        options: [
            'A. 以懲罰個人為目標',
            'B. 隱匿事件以避免責任',
            'C. 重視改善，不究責',
            'D. 先找出誰犯錯',
        ],
        correctAnswerIndex: 2,
        explanation: '無責文化強調從系統中學習，而非專注懲罰個人，以促進公開透明的通報環境。',
    },
];

const App = () => {
    const [gameState, setGameState] = useState<'home' | 'quiz' | 'complete'>('home');
    const [currentLevel, setCurrentLevel] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [feedback, setFeedback] = useState('');

    const handleAnswerClick = (index: number) => {
        if (isAnswered) return;

        setIsAnswered(true);
        setSelectedAnswer(index);
        const isCorrect = index === quizData[currentLevel].correctAnswerIndex;

        if (isCorrect) {
            setFeedback('答對了！你好棒！');
            setTimeout(() => {
                if (currentLevel < quizData.length - 1) {
                    setCurrentLevel(currentLevel + 1);
                    resetLevelState();
                } else {
                    setGameState('complete');
                }
            }, 2500);
        } else {
            setFeedback('不對喔！');
            setTimeout(() => {
                resetLevelState();
            }, 1500);
        }
    };

    const resetLevelState = () => {
        setIsAnswered(false);
        setSelectedAnswer(null);
        setFeedback('');
    };
    
    const handleRestart = () => {
        setCurrentLevel(0);
        setGameState('quiz');
        resetLevelState();
    };

    const handleStartGame = () => {
        setGameState('quiz');
    };

    const currentQuestion = quizData[currentLevel];
    
    if (gameState === 'home') {
        return (
            <div className="quiz-container home-screen">
                <img src="https://lh3.googleusercontent.com/d/15xtNNBqC2OVMwWH7yaUO5Psw3h9lVcnG" alt="彰化基督教醫院 Logo" className="logo-img" />
                <div className="ai-badge">AI守門員</div>
                <h1>【異常說出來，安全留下來】</h1>
                <p>歡迎參加彰基「異常說出來，安全留下來」問答遊戲！</p>
                <p>透過簡單的題目，一起深入了解如何打造安全的醫療文化與環境。</p>
                <p>AI 協助偵測異常事件、醫品病安從回報開始</p>
                <p>準備好了嗎？</p>
                <button className="start-btn" onClick={handleStartGame}>
                    開始挑戰！
                </button>
                 <p className="designer-credit">遊戲設計：彰化基督教醫院 醫院品質管理部</p>
            </div>
        );
    }
    
    if (gameState === 'complete') {
        return (
            <div className="quiz-container completion-screen">
                <div className="ai-badge">AI守門員</div>
                <div className="trophy-icon">🏆</div>
                <h2>恭喜！您是「異常說出來，安全留下來」達人！</h2>
                <p>感謝您的參與，讓我們一起守護病人安全</p>
                <p>彰化基督教醫院 醫院品質管理部 關心您</p>
                <button className="restart-btn" onClick={handleRestart}>
                    再次挑戰
                </button>
                <p className="designer-credit">遊戲設計：彰化基督教醫院 醫院品質管理部</p>
            </div>
        );
    }

    return (
        <div className="quiz-container">
            <div className="ai-badge">AI守門員</div>
            <h1>【異常說出來，安全留下來】問答遊戲</h1>
            <div className="level-indicator">進度 {currentLevel + 1} / {quizData.length}</div>
            <p className="question-text">{currentQuestion.question}</p>
            <div className={`options-grid ${currentQuestion.options.length === 2 ? 'two-cols' : ''}`}>
                {currentQuestion.options.map((option, index) => {
                    let buttonClass = 'option-btn';
                    if (isAnswered) {
                        if (index === currentQuestion.correctAnswerIndex) {
                            buttonClass += ' correct';
                        } else if (index === selectedAnswer) {
                            buttonClass += ' incorrect';
                        }
                    }
                    return (
                        <button
                            key={index}
                            className={buttonClass}
                            onClick={() => handleAnswerClick(index)}
                            disabled={isAnswered}
                            aria-pressed={selectedAnswer === index}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>
            <div className="feedback-container">
                {feedback && (
                    <>
                        <p className={`feedback-message ${feedback === '答對了！你好棒！' ? 'correct-text' : 'incorrect-text'}`}>
                            {feedback}
                        </p>
                        {feedback === '答對了！你好棒！' && <p className="explanation-text">{currentQuestion.explanation}</p>}
                    </>
                )}
            </div>
            <p className="designer-credit">遊戲設計：彰化基督教醫院 醫院品質管理部</p>
        </div>
    );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
