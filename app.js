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
},
{
word:"assignment",
partOfSpeech:"noun",
level:"B1",
ukIpa:"/əˈsaɪnmənt/",
usIpa:"/əˈsaɪnmənt/",
example:"The teacher gave us a writing assignment.",
definition:"A piece of work given to students.",
meaning:"bài tập được giao"
}
];

let current = 0;

function renderWord() {

const item = words[current];

document.getElementById("word").textContent =
item.word.toUpperCase();

document.getElementById("partOfSpeech").textContent =
item.partOfSpeech;

document.getElementById("level").textContent =
item.level;

document.getElementById("ukIpa").textContent =
item.ukIpa;

document.getElementById("usIpa").textContent =
item.usIpa;

document.getElementById("example").textContent =
item.example;

document.getElementById("definition").textContent =
item.definition;

document.getElementById("meaning").textContent =
item.meaning;

const progress =
((current + 1) / words.length) * 100;

document.querySelector(".progress-bar")
.style.width = progress + "%";
}

function nextWord() {
current++;

if(current >= words.length){
current = 0;
}

renderWord();
}

function prevWord() {
current--;

if(current < 0){
current = words.length - 1;
}

renderWord();
}

function speakUK() {

const speech =
new SpeechSynthesisUtterance(
words[current].word
);

speech.lang = "en-GB";

speechSynthesis.speak(speech);
}

function speakUS() {

const speech =
new SpeechSynthesisUtterance(
words[current].word
);

speech.lang = "en-US";

speechSynthesis.speak(speech);
}

renderWord();
