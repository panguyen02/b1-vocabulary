const wor** = [

{
word:"achievement",
partO**peech:"noun",
level:"B1",
ukIpa:"**ˈtʃiːvmənt/",
usIpa:"/əˈtʃiːvmənt**,
example:"Passing the exam was a**reat achievement.",
definition:"S**ething that has been accomplished**uccessfully.",
meaning:"thành tựu**},

{
word:"assignment",
partOfSp**ch:"noun",
level:"B1",
ukIpa:"/əˈ**ɪnmənt/",
usIpa:"/əˈsaɪnmənt/",
e**mple:"The teacher gave us a writi** assignment.",
definition:"A piec**of work given to students.",
mean**g:"bài tập được giao"
},

{
word:**ertificate",
partOfSpeech:"noun",**evel:"B1",
ukIpa:"/səˈtɪfɪkət/",
**Ipa:"/sərˈtɪfɪkət/",
example:"She**eceived a certificate after compl**ing the course.",
definition:"An **ficial document that proves somet**ng.",
meaning:"chứng chỉ"
},

{
w**d:"degree",
partOfSpeech:"noun",
**vel:"B1",
ukIpa:"/dɪˈɡriː/",
usIp**"/dɪˈɡriː/",
example:"He earned a**egree in engineering.",
definitio**"A qualification awarded by a uni**rsity.",
meaning:"bằng đại học"
}**
{
word:"scholarship",
partOfSpee**:"noun",
level:"B1",
ukIpa:"/ˈskɒ**ʃɪp/",
usIpa:"/ˈskɑːlərʃɪp/",
exa**le:"She won a scholarship to stud**abroad.",
definition:"Money award** to support a student's education**,
meaning:"học bổng"
}

];

let c**rent = 0;

function renderWord(){**const word = words[current];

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

const progress =
((current + 1) / words.length) * 100;

document.querySelector(".progress-bar")
.style.width = progress + "%";
}

function nextWord(){

current++;

if(current >= words.length){
current = 0;
}

renderWord();
}

function prevWord(){

current--;

if(current < 0){
current = words.length - 1;
}

renderWord();
}

function speakUK(){

const speech =
new SpeechSynthesisUtterance(
words[current].word
);

speech.lang = "en-GB";

speechSynthesis.speak(speech);
}

function speakUS(){

const speech =
new SpeechSynthesisUtterance(
words[current].word
);

speech.lang = "en-US";

speechSynthesis.speak(speech);
}

renderWord();
