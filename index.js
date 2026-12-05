// لعبة تخمين الرقم
// الفكرة: الكمبيوتر بيختار رقم عشوائي، واللاعب بيحاول يخمنه

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const resetBtn = document.getElementById("resetBtn");

let secretNumber = generateRandomNumber();
let attempts = 0;

function generateRandomNumber(){
  // Math.random() بترجع رقم عشري بين 0 و 1
  // بنضربه في 100 عشان ياخد مدى من 0 لـ 100 تقريبا، وبعدين نقربه لأقرب عدد صحيح
  return Math.floor(Math.random() * 100) + 1;
}

function checkGuess(){
  const guess = Number(guessInput.value);

  if(!guess || guess < 1 || guess > 100){
    message.textContent = "اكتب رقم صحيح بين 1 و 100";
    message.style.color = "#c94b4b";
    return;
  }

  attempts++;
  attemptsText.textContent = `عدد المحاولات: ${attempts}`;

  if(guess === secretNumber){
    message.textContent = `🎉 برافو! الرقم كان ${secretNumber}`;
    message.style.color = "#2e9e5b";
    guessBtn.disabled = true;
  } else if(guess < secretNumber){
    message.textContent = "الرقم أكبر من كده ⬆️";
    message.style.color = "#3a3a3a";
  } else {
    message.textContent = "الرقم أصغر من كده ⬇️";
    message.style.color = "#3a3a3a";
  }

  guessInput.value = "";
  guessInput.focus();
}

function resetGame(){
  secretNumber = generateRandomNumber();
  attempts = 0;
  attemptsText.textContent = "عدد المحاولات: 0";
  message.textContent = "ابدأ التخمين!";
  message.style.color = "#3a3a3a";
  guessInput.value = "";
  guessBtn.disabled = false;
}

guessBtn.addEventListener("click", checkGuess);

// نخلي زرار Enter يشتغل زي الضغط على زرار "تخمين"
guessInput.addEventListener("keypress", (event) => {
  if(event.key === "Enter") checkGuess();
});

resetBtn.addEventListener("click", resetGame);