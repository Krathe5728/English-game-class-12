// Dữ liệu 50 câu hỏi (Giữ nguyên mảng dữ liệu cũ của bạn)
const quizData = [
    // 1-10: Pronunciation
    { question: "Choose the word whose underlined part is pronounced differently: <u>f</u>an, o<u>f</u>, lea<u>f</u>, roo<u>f</u>", answers: ["A. fan", "B. of", "C. leaf", "D. roof"], correct: "B" },
    { question: "Choose the word whose underlined part is pronounced differently: stay<u>ed</u>, listen<u>ed</u>, fill<u>ed</u>, watch<u>ed</u>", answers: ["A. stayed", "B. listened", "C. filled", "D. watched"], correct: "D" },
    { question: "Choose the word whose underlined part is pronounced differently: h<u>o</u>me, g<u>o</u>, n<u>o</u>, d<u>o</u>", answers: ["A. home", "B. go", "C. no", "D. do"], correct: "D" },
    { question: "Choose the word whose underlined part is pronounced differently: c<u>a</u>t, b<u>a</u>g, d<u>a</u>d, m<u>a</u>ke", answers: ["A. cat", "B. bag", "C. dad", "D. make"], correct: "D" },
    { question: "Choose the word whose underlined part is pronounced differently: smil<u>es</u>, book<u>s</u>, cup<u>s</u>, hat<u>s</u>", answers: ["A. smiles", "B. books", "C. cups", "D. hats"], correct: "A" },
    { question: "Choose the word whose underlined part is pronounced differently: th<u>ink</u>, th<u>is</u>, th<u>ey</u>, th<u>en</u>", answers: ["A. think", "B. this", "C. they", "D. then"], correct: "A" },
    { question: "Choose the word whose underlined part is pronounced differently: school<u>s</u>, boy<u>s</u>, day<u>s</u>, week<u>s</u>", answers: ["A. schools", "B. boys", "C. days", "D. weeks"], correct: "D" },
    { question: "Choose the word whose underlined part is pronounced differently: <u>h</u>ouse, <u>h</u>orse, <u>h</u>our, <u>h</u>i", answers: ["A. house", "B. horse", "C. hour", "D. hi"], correct: "C" },
    { question: "Choose the word whose underlined part is pronounced differently: <u>ch</u>urch, <u>ch</u>op, <u>ch</u>air, <u>ch</u>aracter", answers: ["A. church", "B. chop", "C. chair", "D. character"], correct: "D" },
    { question: "Choose the word whose underlined part is pronounced differently: m<u>i</u>nd, s<u>i</u>t, f<u>i</u>nd, k<u>i</u>nd", answers: ["A. mind", "B. sit", "C. find", "D. kind"], correct: "B" },
    // ... (Các câu hỏi từ 11-50 giữ nguyên như file cũ của bạn)
    { question: "If I ______ you, I would take that job.", answers: ["A. am", "B. was", "C. were", "D. had been"], correct: "C" },
    { question: "She ______ English for 10 years before she moved to London.", answers: ["A. has studied", "B. had studied", "C. studies", "D. was studying"], correct: "B" },
    { question: "Which word is closest in meaning to 'rapid'?", answers: ["A. slow", "B. fast", "C. weak", "D. huge"], correct: "B" },
    { question: "The book ______ by Jack yesterday.", answers: ["A. was bought", "B. bought", "C. is bought", "D. has bought"], correct: "A" },
    { question: "I am interested ______ learning about Artificial Intelligence.", answers: ["A. on", "B. at", "C. in", "D. with"], correct: "C" },
    { question: "She is the student ______ won the first prize.", answers: ["A. who", "B. whom", "C. which", "D. whose"], correct: "A" },
    { question: "They ______ to the cinema last night.", answers: ["A. go", "B. went", "C. have gone", "D. was going"], correct: "B" },
    { question: "You should ______ your homework before going out.", answers: ["A. do", "B. doing", "C. to do", "D. done"], correct: "A" },
    { question: "The weather is ______ today than it was yesterday.", answers: ["A. good", "B. better", "C. best", "D. well"], correct: "B" },
    { question: "I ______ my keys. Have you seen them?", answers: ["A. lose", "B. lost", "C. have lost", "D. am losing"], correct: "C" },
    { question: "Look! The bus ______.", answers: ["A. comes", "B. is coming", "C. has come", "D. came"], correct: "B" },
    { question: "He is ______ at English than his brother.", answers: ["A. bad", "B. worse", "C. worst", "D. badly"], correct: "B" },
    { question: "I enjoy ______ books in my free time.", answers: ["A. read", "B. reading", "C. to read", "D. reads"], correct: "B" },
    { question: "She suggested ______ to the beach.", answers: ["A. go", "B. going", "C. to go", "D. goes"], correct: "B" },
    { question: "By the time we arrived, the train ______.", answers: ["A. left", "B. has left", "C. had left", "D. leaves"], correct: "C" },
    { question: "Which word is the opposite of 'generous'?", answers: ["A. kind", "B. mean", "C. helpful", "D. rich"], correct: "B" },
    { question: "They have lived here ______ 2010.", answers: ["A. for", "B. since", "C. during", "D. ago"], correct: "B" },
    { question: "The man ______ car was stolen is very sad.", answers: ["A. who", "B. whom", "C. whose", "D. which"], correct: "C" },
    { question: "Artificial Intelligence is a ______ field of study.", answers: ["A. fascinate", "B. fascinating", "C. fascinated", "D. fascination"], correct: "B" },
    { question: "I wish I ______ more time to study.", answers: ["A. have", "B. had", "C. am having", "D. will have"], correct: "B" },
    { question: "Would you mind ______ the window?", answers: ["A. open", "B. opening", "C. to open", "D. opened"], correct: "B" },
    { question: "He failed the exam ______ he didn't study hard.", answers: ["A. because", "B. although", "C. so", "D. but"], correct: "A" },
    { question: "The more you practice, ______ you become.", answers: ["A. the good", "B. the better", "C. the best", "D. better"], correct: "B" },
    { question: "Despite ______ tired, she finished the project.", answers: ["A. be", "B. being", "C. was", "D. she was"], correct: "B" },
    { question: "Unless it ______ raining, we will go for a walk.", answers: ["A. stops", "B. stop", "C. will stop", "D. stopped"], correct: "A" },
    { question: "I ______ to music when the phone rang.", answers: ["A. listen", "B. listened", "C. was listening", "D. have listened"], correct: "C" },
    { question: "Which word is a synonym for 'difficult'?", answers: ["A. easy", "B. hard", "C. simple", "D. soft"], correct: "B" },
    { question: "This is the ______ movie I have ever seen.", answers: ["A. exciting", "B. more exciting", "C. most exciting", "D. as exciting"], correct: "C" },
    { question: "He asked me where I ______ from.", answers: ["A. come", "B. coming", "C. came", "D. to come"], correct: "C" },
    { question: "It is important ______ your hands before eating.", answers: ["A. wash", "B. to wash", "C. washing", "D. washed"], correct: "B" },
    { question: "She is ______ enough to lift this box.", answers: ["A. strong", "B. strength", "C. strongly", "D. strengthen"], correct: "A" },
    { question: "I ______ my homework yet.", answers: ["A. didn't finish", "B. haven't finished", "C. don't finish", "D. am not finishing"], correct: "B" },
    { question: "We ______ each other since we were children.", answers: ["A. know", "B. knew", "C. have known", "D. are knowing"], correct: "C" },
    { question: "The house ______ every 5 years.", answers: ["A. paints", "B. is painted", "C. is painting", "D. painted"], correct: "B" },
    { question: "If it rains tomorrow, we ______ the picnic.", answers: ["A. cancel", "B. will cancel", "C. would cancel", "D. cancelled"], correct: "B" },
    { question: "Which word is the opposite of 'arrival'?", answers: ["A. departure", "B. entrance", "C. meeting", "D. coming"], correct: "A" },
    { question: "He is famous ______ his beautiful paintings.", answers: ["A. in", "B. for", "C. with", "D. at"], correct: "B" },
    { question: "I can't stand ______ in long queues.", answers: ["A. wait", "B. waiting", "C. to wait", "D. waited"], correct: "B" },
    { question: "You ______ better see a doctor.", answers: ["A. should", "B. had", "C. would", "D. ought"], correct: "B" },
    { question: "Everything is ______ control.", answers: ["A. under", "B. in", "C. on", "D. at"], correct: "A" }
];

let shuffledQuestions = []; // Mảng chứa câu hỏi đã xáo trộn
let currentIdx = 0;
let score = 0;

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const feedback = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const qNumDisplay = document.getElementById('question-number');

startBtn.onclick = startGame;
restartBtn.onclick = startGame;
nextBtn.onclick = () => {
    currentIdx++;
    showQuestion();
};

// --- HÀM XÁO TRỘN MẢNG ---
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    currentIdx = 0;
    score = 0;
    
    // Xáo trộn dữ liệu gốc và lưu vào mảng tạm để chơi
    shuffledQuestions = shuffle([...quizData]); 
    
    startScreen.classList.add('hide');
    resultScreen.classList.add('hide');
    quizScreen.classList.remove('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    let q = shuffledQuestions[currentIdx]; // Lấy từ mảng đã xáo trộn
    qNumDisplay.innerText = `Question ${currentIdx + 1}/${shuffledQuestions.length}`;
    scoreDisplay.innerText = `Score: ${score}`;
    questionText.innerHTML = q.question;

    q.answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.innerHTML = ans;
        btn.classList.add('ans-btn');
        btn.onclick = () => selectAns(ans.charAt(0), btn);
        answerButtons.appendChild(btn);
    });
}

function resetState() {
    nextBtn.classList.add('hide');
    feedback.classList.add('hide');
    answerButtons.innerHTML = '';
}

function selectAns(choice, btn) {
    const correct = shuffledQuestions[currentIdx].correct;
    const allBtns = document.querySelectorAll('.ans-btn');
    allBtns.forEach(b => b.disabled = true);

    if (choice === correct) {
        score++;
        btn.classList.add('correct');
        feedback.innerText = "Correct!";
        feedback.className = "feedback correct";
    } else {
        btn.classList.add('wrong');
        feedback.innerText = `Wrong! The correct answer is ${correct}`;
        feedback.className = "feedback wrong";
        allBtns.forEach(b => {
            if (b.innerText.startsWith(correct)) b.classList.add('correct');
        });
    }

    feedback.classList.remove('hide');
    scoreDisplay.innerText = `Score: ${score}`;

    if (currentIdx < shuffledQuestions.length - 1) {
        nextBtn.classList.remove('hide');
    } else {
        setTimeout(showResult, 1500);
    }
}

function showResult() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    document.getElementById('final-score').innerText = `Your Score: ${score} / ${shuffledQuestions.length}`;
}