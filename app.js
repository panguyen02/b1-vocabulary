const words = [
{
word:"achievement",
partOfSpeech:"noun",
level:"B1",
ukIpa:"/əˈtʃiːvmənt/",
usIpa:"/əˈtʃiːvmənt/",
example:"Passing the exam was a great achievement.",
definition:"Something that has been accomplished successfully.",
meaning:"thành tựu"
}
];

let current = 0;

function renderWord(){

const word = words[current];

document.getElementById("word").innerText =
word.word.toUpperCase();

document.getElementById("partOfSpeech").innerText =
word.partOfSpeech;

document.getElementById("level").innerText =
word.level;

document.getElementById("ukIpa").innerText =
word.ukIpa;

document.getElementById("usIpa").innerText =
word.usIpa;

document.getElementById("example").innerText =
word.example;

document.getElementById("definition").innerText =
word.definition;

document.getElementById("meaning").innerText =
word.meaning;
}

function nextWord(){}
function prevWord(){}

function speakUK(){
const speech = new SpeechSynthesisUtterance(words[current].word);
speech.lang = "en-GB";
speechSynthesis.speak(speech);
}

function speakUS(){
const speech = new SpeechSynthesisUtterance(words[current].word);
speech.lang = "en-US";
speechSynthesis.speak(speech);
}

renderWord();
