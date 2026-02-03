// 연락하기: 받을 이메일 (mailto 사용 시)
const CONTACT_EMAIL = "yyeohun16@gmail.com";
// Formspree 사용 시: https://formspree.io 에서 yyeohun16@gmail.com으로 폼 생성 후 발급받은 ID 입력
const FORMSPREE_FORM_ID = "YOUR_FORM_ID";

// 일본어 단어 데이터 (일본어, 한국어 뜻)
const VOCABULARY = [
  { ja: "水", ko: "물" },
  { ja: "火", ko: "불" },
  { ja: "人", ko: "사람" },
  { ja: "山", ko: "산" },
  { ja: "川", ko: "강" },
  { ja: "木", ko: "나무" },
  { ja: "日", ko: "날, 해" },
  { ja: "月", ko: "달" },
  { ja: "年", ko: "해, 년" },
  { ja: "今日", ko: "오늘" },
  { ja: "明日", ko: "내일" },
  { ja: "昨日", ko: "어제" },
  { ja: "時間", ko: "시간" },
  { ja: "食べる", ko: "먹다" },
  { ja: "飲む", ko: "마시다" },
  { ja: "行く", ko: "가다" },
  { ja: "来る", ko: "오다" },
  { ja: "見る", ko: "보다" },
  { ja: "聞く", ko: "듣다" },
  { ja: "読む", ko: "읽다" },
  { ja: "書く", ko: "쓰다" },
  { ja: "話す", ko: "말하다" },
  { ja: "勉強", ko: "공부" },
  { ja: "仕事", ko: "일" },
  { ja: "学校", ko: "학교" },
  { ja: "家", ko: "집" },
  { ja: "友達", ko: "친구" },
  { ja: "先生", ko: "선생님" },
  { ja: "赤い", ko: "빨간" },
  { ja: "青い", ko: "파란" },
  { ja: "白い", ko: "흰" },
  { ja: "黒い", ko: "검은" },
  { ja: "大きい", ko: "큰" },
  { ja: "小さい", ko: "작은" },
  { ja: "新しい", ko: "새로운" },
  { ja: "古い", ko: "오래된" },
  { ja: "暑い", ko: "덥다" },
  { ja: "寒い", ko: "춥다" },
  { ja: "雨", ko: "비" },
  { ja: "雪", ko: "눈" },
  { ja: "朝", ko: "아침" },
  { ja: "昼", ko: "낮" },
  { ja: "夜", ko: "밤" },
  { ja: "春", ko: "봄" },
  { ja: "夏", ko: "여름" },
  { ja: "秋", ko: "가을" },
  { ja: "冬", ko: "겨울" },
  { ja: "元気", ko: "건강, 기운" },
  { ja: "好き", ko: "좋아함" },
  { ja: "嫌い", ko: "싫어함" },
  { ja: "ありがとう", ko: "감사합니다" },
  { ja: "すみません", ko: "죄송합니다" },
  { ja: "おはよう", ko: "안녕 (아침)" },
  { ja: "こんにちは", ko: "안녕하세요" },
  { ja: "さようなら", ko: "안녕히 가세요" },
  { ja: "お金", ko: "돈" },
  { ja: "電話", ko: "전화" },
  { ja: "電車", ko: "전철" },
  { ja: "駅", ko: "역" },
  { ja: "店", ko: "가게" },
  { ja: "病院", ko: "병원" },
  { ja: "切手", ko: "우표" },
  { ja: "手紙", ko: "편지" },
  { ja: "新聞", ko: "신문" },
  { ja: "映画", ko: "영화" },
  { ja: "音楽", ko: "음악" },
  { ja: "旅行", ko: "여행" },
  { ja: "休み", ko: "휴일, 쉼" },
  { ja: "始める", ko: "시작하다" },
  { ja: "終わる", ko: "끝나다" },
  { ja: "開ける", ko: "열다" },
  { ja: "閉める", ko: "닫다" },
  { ja: "起きる", ko: "일어나다" },
  { ja: "寝る", ko: "자다" },
  { ja: "買う", ko: "사다" },
  { ja: "売る", ko: "팔다" },
  { ja: "作る", ko: "만들다" },
  { ja: "待つ", ko: "기다리다" },
  { ja: "分かる", ko: "이해하다" },
  { ja: "教える", ko: "가르치다" },
  { ja: "習う", ko: "배우다" },
  { ja: "便利", ko: "편리한" },
  { ja: "静か", ko: "조용한" },
  { ja: "賑やか", ko: "시끌벅적한" },
  { ja: "有名", ko: "유명한" },
  { ja: "大切", ko: "소중한" },
  { ja: "簡単", ko: "간단한" },
  { ja: "難しい", ko: "어려운" },
  { ja: "易しい", ko: "쉬운" },
  { ja: "美味しい", ko: "맛있는" },
  { ja: "綺麗", ko: "예쁜, 깨끗한" },
  { ja: "遅い", ko: "늦은" },
  { ja: "早い", ko: "이른" },
  { ja: "近い", ko: "가까운" },
  { ja: "遠い", ko: "먼" },
  { ja: "高い", ko: "높은, 비싼" },
  { ja: "安い", ko: "싼" },
  { ja: "多い", ko: "많은" },
  { ja: "少ない", ko: "적은" },
  { ja: "良い", ko: "좋은" },
  { ja: "悪い", ko: "나쁜" },
  { ja: "熱い", ko: "뜨거운" },
  { ja: "冷たい", ko: "차가운" },
  { ja: "甘い", ko: "달콤한" },
  { ja: "辛い", ko: "매운" },
  { ja: "危ない", ko: "위험한" },
  { ja: "安全", ko: "안전한" },
  { ja: "本当", ko: "진짜" },
  { ja: "大丈夫", ko: "괜찮다" },
  { ja: "頑張る", ko: "힘내다, 열심히 하다" },
];

// 상태
let currentQuiz = [];
let currentIndex = 0;
let score = 0;
let answered = false;

// DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const quizCount = document.getElementById("quiz-count");
const quizDirection = document.getElementById("quiz-direction");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionLabel = document.getElementById("question-label");
const questionWord = document.getElementById("question-word");
const choicesContainer = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const scoreValue = document.getElementById("score-value");
const scoreTotal = document.getElementById("score-total");
const resultMessage = document.getElementById("result-message");
const retryBtn = document.getElementById("retry-btn");
const contactBtn = document.getElementById("contact-btn");
const contactModal = document.getElementById("contact-modal");
const contactClose = document.getElementById("contact-close");
const contactForm = document.getElementById("contact-form");
const contactFormMessage = document.getElementById("contact-form-message");
const contactSubmit = document.getElementById("contact-submit");

// 유틸: 배열 셔플
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 퀴즈 문제 생성 (정답 1개 + 오답 3개)
function buildQuiz(count, direction) {
  const shuffled = shuffle(VOCABULARY);
  const selected = shuffled.slice(0, Math.min(count, VOCABULARY.length));
  return selected.map((item) => {
    const others = VOCABULARY.filter((v) => v !== item);
    const wrongChoices = shuffle(others).slice(0, 3).map((v) => v.ko);
    const allChoices = shuffle([item.ko, ...wrongChoices]);
    return {
      ja: item.ja,
      ko: item.ko,
      choices: allChoices,
      direction,
    };
  });
}

// 화면 전환
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}

// 퀴즈 문제 표시
function renderQuestion() {
  const total = currentQuiz.length;
  const q = currentQuiz[currentIndex];
  const isJaToKo = q.direction === "ja-to-ko";

  progressText.textContent = `${currentIndex + 1} / ${total}`;
  progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

  questionLabel.textContent = isJaToKo ? "이 단어의 뜻은?" : "이 뜻의 일본어는?";
  questionWord.textContent = isJaToKo ? q.ja : q.ko;
  questionWord.style.fontFamily = isJaToKo ? "var(--font-ja)" : "var(--font-kr)";

  choicesContainer.innerHTML = "";
  q.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = isJaToKo ? choice : (VOCABULARY.find((v) => v.ko === choice)?.ja ?? choice);
    if (!isJaToKo) btn.style.fontFamily = "var(--font-ja)";
    btn.addEventListener("click", () => selectAnswer(btn, choice));
    choicesContainer.appendChild(btn);
  });

  nextBtn.disabled = true;
  answered = false;
}

// 답 선택
function selectAnswer(btn, selectedKo) {
  if (answered) return;
  answered = true;
  const q = currentQuiz[currentIndex];
  const isCorrect = selectedKo === q.ko;

  if (isCorrect) score++;

  document.querySelectorAll(".choice-btn").forEach((b) => {
    b.classList.add("disabled");
    if (b.textContent === (q.direction === "ja-to-ko" ? q.ko : q.ja)) b.classList.add("correct");
    else if (b === btn && !isCorrect) b.classList.add("wrong");
  });

  nextBtn.disabled = false;
}

// 다음 / 결과
function nextOrResult() {
  if (currentIndex < currentQuiz.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

// 결과 화면
function showResult() {
  const total = currentQuiz.length;
  scoreValue.textContent = score;
  scoreTotal.textContent = ` / ${total}`;

  let msg = "";
  const pct = total ? (score / total) * 100 : 0;
  if (pct >= 90) msg = "훌륭해요! 거의 다 맞추셨네요. 🎌";
  else if (pct >= 70) msg = "잘했어요! 조금만 더 연습해보세요.";
  else msg = "다시 도전해보세요! 반복이 실력이에요.";

  resultMessage.textContent = msg;
  showScreen(resultScreen);
}

// 시작
function startQuiz() {
  const count = parseInt(quizCount.value, 10);
  const direction = quizDirection.value;
  currentQuiz = buildQuiz(count, direction);
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  renderQuestion();
}

// 연락하기 모달
function openContactModal() {
  contactModal.classList.add("active");
  contactModal.setAttribute("aria-hidden", "false");
  contactForm.reset();
  contactFormMessage.textContent = "";
  contactFormMessage.className = "form-message";
}

function closeContactModal() {
  contactModal.classList.remove("active");
  contactModal.setAttribute("aria-hidden", "true");
}

function showFormMessage(text, isError) {
  contactFormMessage.textContent = text;
  contactFormMessage.className = "form-message " + (isError ? "error" : "success");
}

async function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  if (!name || !phone || !email) {
    showFormMessage("모든 항목을 입력해 주세요.", true);
    return;
  }

  contactSubmit.disabled = true;
  showFormMessage("");

  const useFormspree =
    FORMSPREE_FORM_ID && FORMSPREE_FORM_ID !== "YOUR_FORM_ID";

  if (useFormspree) {
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          _replyto: email,
        }),
      });
      if (res.ok) {
        showFormMessage("제출되었습니다. 감사합니다.");
        contactForm.reset();
      } else {
        showFormMessage("제출에 실패했습니다. 잠시 후 다시 시도해 주세요.", true);
      }
    } catch (err) {
      showFormMessage("네트워크 오류입니다. 잠시 후 다시 시도해 주세요.", true);
    } finally {
      contactSubmit.disabled = false;
    }
  } else {
    const subject = encodeURIComponent("일본어 퀴즈 사이트 문의");
    const body = encodeURIComponent(
      `이름: ${name}\n전화번호: ${phone}\n이메일: ${email}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    showFormMessage("메일 앱이 열렸습니다. 보내기를 눌러 주세요.");
    contactSubmit.disabled = false;
  }
}

contactBtn.addEventListener("click", openContactModal);
contactClose.addEventListener("click", closeContactModal);
contactModal.addEventListener("click", (e) => {
  if (e.target === contactModal) closeContactModal();
});
contactForm.addEventListener("submit", handleContactSubmit);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && contactModal.classList.contains("active"))
    closeContactModal();
});

// 이벤트
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextOrResult);
retryBtn.addEventListener("click", () => showScreen(startScreen));
