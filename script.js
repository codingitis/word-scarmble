
let words = [
  {
    word: "ZEUS",
    hint: "throws lightning bolts from Olympus🐦‍🔥 "
  },
  {
    word: "APOLLO",
    hint: "God of music, poetry, and the sun☀️"
  },
  {
    word: "HADES",
    hint: "God of the underworld💀"
  },
  {
    word: "ATHENA",
    hint: "Goddess of wisdom and battle strategy🦉"
  },
  {
    word: "POSEIDON",
    hint: "God of the sea"
  },
  {
    word: "GARDEN OF EDEN",
    hint: "where adam and eve met for the first time🌳"
  },
  {
    word: "ARTEMIS",
    hint: "Goddess of the hunt and moon🌙"
  },
  {
    word: "DIONYSUS",
    hint: "God of wine and parties🍇"
  },
  {
    word: "APHRODITE",
    hint: "Goddess of love and beauty💖"
  },
  {
    word: "DEMETER",
    hint: "Goddess of agriculture and harvest🌾"
  },
  {
    word: "HERMES",
    hint: "Messenger god, winged sandals and travels between worlds🧚"
  },
  {
    word: "HERA",
    hint: "goddess of marriage and birth👰"
  },
  {
    word: "OLYMPUS",
    hint: "Home of the gods the empire state building🏛️"
  },
  {
    word: "THE UNDERWORLD",
    hint: "hades's realm where souls go after death"
  },
  {
    word: "ANNABETH",
    hint: "Daughter of Athena"
  },
  {
    word: "MORPHEUS",
    hint: "the dream lord sara's husband , he creates your dreams"
  },
  {
    word: "MEDUSA",
    hint: "snakes for hair,stone gaze ,one look"
  },
  {
    word: "ORPHEUS",
    hint: "the son of a bitch could not not look back and lost the love of his life forever khak to sar"
  },
  {
    word: "SIREN",
    hint: "	Her song lures sailors to their grave, no man can resist"
  },
  
];

const wordText = document.querySelector(".word"),
  hintText = document.querySelector(".hint span"),
  timeText = document.querySelector(".time b"),
  inputField = document.querySelector("input"),
  refreshBtn = document.querySelector(".refresh-word"),
  checkBtn = document.querySelector(".check-word");

let correctWord, timer;


const initTimer = (maxTime) => {
  clearInterval(timer);
  timer = setInterval(() => {
    if (maxTime > 0) {
      maxTime--;
      return (timeText.innerText = maxTime);
    }
    alert(`Time off! ${correctWord.toUpperCase()} was the correct word`);
    initGame();
  }, 1000);
};


const initGame = () => {
  initTimer(45);
  let randomObj = words[Math.floor(Math.random() * words.length)];
  let wordArray = randomObj.word.split("");
  for (let i = wordArray.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [wordArray[i], wordArray[j]] = [wordArray[j], wordArray[i]];
  }
  wordText.innerText = wordArray.join("");
  hintText.innerText = randomObj.hint;
  correctWord = randomObj.word.toLowerCase();
  inputField.value = "";
  inputField.setAttribute("maxlength", correctWord.length);
};
initGame();

const checkWord = () => {
  let userWord = inputField.value.toLowerCase();
  if (!userWord) return alert("Please enter the word to check!");
  if (userWord !== correctWord)
    return alert(`Oops! ${userWord} is not a correct word`);
  alert(`Congrats! ${correctWord.toUpperCase()} is the correct word`);
  initGame();
};

refreshBtn.addEventListener("click", initGame);
checkBtn.addEventListener("click", checkWord);