// 게임 상태 관리
const gameState = {
    remainingQuestions: [...balanceQuestions], // 남은 질문들
    usedQuestions: [], // 사용된 질문들
    currentQuestion: null,
    selectedChoice: null,
    currentQuestionIndex: 0,
    totalQuestions: balanceQuestions.length
};

// DOM 요소
const startScreen = document.getElementById('startScreen');
const questionScreen = document.getElementById('questionScreen');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const resetBtn = document.getElementById('resetBtn');
const infoBtn = document.getElementById('infoBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const infoModal = document.getElementById('infoModal');

const questionText = document.getElementById('questionText');
const leftChoice = document.getElementById('leftChoice');
const rightChoice = document.getElementById('rightChoice');
const leftEmoji = document.getElementById('leftEmoji');
const rightEmoji = document.getElementById('rightEmoji');
const choiceLeft = document.getElementById('choiceLeft');
const choiceRight = document.getElementById('choiceRight');
const selectedChoice = document.getElementById('selectedChoice');
const selectedText = document.getElementById('selectedText');
const selectedEmoji = document.getElementById('selectedEmoji');

const currentQuestionNum = document.getElementById('currentQuestionNum');
const progressFill = document.getElementById('progressFill');
const remainingCount = document.getElementById('remainingCount');
const playedCount = document.getElementById('playedCount');

// 게임 시작
function startGame() {
    // 질문 섞기
    shuffleArray(gameState.remainingQuestions);
    
    // 상태 초기화
    gameState.usedQuestions = [];
    gameState.currentQuestionIndex = 0;
    gameState.selectedChoice = null;
    
    // 화면 전환
    startScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    
    // 첫 번째 질문 표시
    showNextQuestion();
    
    // 통계 업데이트
    updateStats();
}

// 다음 질문 표시
function showNextQuestion() {
    if (gameState.remainingQuestions.length === 0) {
        // 모든 질문을 다 사용한 경우
        alert('모든 질문을 다 풀었습니다! 게임을 초기화합니다.');
        resetGame();
        return;
    }
    
    // 다음 질문 가져오기
    gameState.currentQuestion = gameState.remainingQuestions.pop();
    gameState.usedQuestions.push(gameState.currentQuestion);
    gameState.currentQuestionIndex++;
    gameState.selectedChoice = null;
    
    // 질문 표시
    questionText.textContent = gameState.currentQuestion.question;
    leftChoice.textContent = gameState.currentQuestion.choiceA;
    rightChoice.textContent = gameState.currentQuestion.choiceB;
    leftEmoji.textContent = gameState.currentQuestion.emojiA;
    rightEmoji.textContent = gameState.currentQuestion.emojiB;
    
    // 선택지 초기화
    choiceLeft.classList.remove('selected-left');
    choiceRight.classList.remove('selected-right');
    selectedChoice.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // 진행 상태 업데이트
    currentQuestionNum.textContent = gameState.currentQuestionIndex;
    const progressPercent = (gameState.currentQuestionIndex / gameState.totalQuestions) * 100;
    progressFill.style.width = `${progressPercent}%`;
    
    // 통계 업데이트
    updateStats();
}

// 선택지 선택
function selectChoice(choice) {
    if (gameState.selectedChoice) return; // 이미 선택한 경우 무시
    
    gameState.selectedChoice = choice;
    
    if (choice === 'A') {
        choiceLeft.classList.add('selected-left');
        selectedText.textContent = gameState.currentQuestion.choiceA;
        selectedEmoji.textContent = gameState.currentQuestion.emojiA;
    } else {
        choiceRight.classList.add('selected-right');
        selectedText.textContent = gameState.currentQuestion.choiceB;
        selectedEmoji.textContent = gameState.currentQuestion.emojiB;
    }
    
    selectedChoice.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
}

// 게임 재시작 (현재 질문에서 다시 시작)
function restartCurrentQuestion() {
    gameState.selectedChoice = null;
    choiceLeft.classList.remove('selected-left');
    choiceRight.classList.remove('selected-right');
    selectedChoice.classList.add('hidden');
    nextBtn.classList.add('hidden');
}

// 게임 초기화 (처음부터)
function resetGame() {
    // 상태 초기화
    gameState.remainingQuestions = [...balanceQuestions];
    gameState.usedQuestions = [];
    gameState.currentQuestion = null;
    gameState.selectedChoice = null;
    gameState.currentQuestionIndex = 0;
    
    // 화면 전환
    questionScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    
    // 통계 업데이트
    updateStats();
}

// 통계 업데이트
function updateStats() {
    remainingCount.textContent = gameState.remainingQuestions.length;
    playedCount.textContent = gameState.usedQuestions.length;
}

// 배열 섞기 (Fisher-Yates 알고리즘)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 모달 열기/닫기
function openModal() {
    infoModal.classList.remove('hidden');
}

function closeModal() {
    infoModal.classList.add('hidden');
}

// 이벤트 리스너
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', showNextQuestion);
restartBtn.addEventListener('click', restartCurrentQuestion);
resetBtn.addEventListener('click', resetGame);
infoBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// 선택지 클릭 이벤트
choiceLeft.addEventListener('click', () => selectChoice('A'));
choiceRight.addEventListener('click', () => selectChoice('B'));

// 모달 외부 클릭 시 닫기
infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) {
        closeModal();
    }
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !infoModal.classList.contains('hidden')) {
        closeModal();
    }
});

// 초기 통계 업데이트
updateStats();