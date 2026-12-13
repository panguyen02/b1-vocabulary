const words = [
{
  word: "achievement",
  partOfSpeech: "noun",
  level: "B1",
  ukIpa: "/əˈtʃiːvmənt/",
  usIpa: "/əˈtʃiːvmənt/",
  example: "Passing the exam was a great achievement.",
  definition: "Something that has been accomplished successfully.",
  meaning: "thành tựu"
},
{
  word: "assignment",
  partOfSpeech: "noun",
  level: "B1",
  ukIpa: "/əˈsaɪnmənt/",
  usIpa: "/əˈsaɪnmənt/",
  example: "The teacher gave us a writing assignment.",
  definition: "A piece of work given to students.",
  meaning: "bài tập được giao"
},
{
  word: "certificate",
  partOfSpeech: "noun",
  level: "B1",
  ukIpa: "/səˈtɪfɪkət/",
  usIpa: "/sərˈtɪfɪkət/",
  example: "She received a certificate after completing the course.",
  definition: "An official document that proves something.",
  meaning: "chứng chỉ"
},
{
  word: "degree",
  partOfSpeech: "noun",
  level: "B1",
  ukIpa: "/dɪˈɡriː/",
  usIpa: "/dɪˈɡriː/",
  example: "He earned a degree in engineering.",
  definition: "A qualification awarded by a university.",
  meaning: "bằng đại học"
},
{
  word: "scholarship",
  partOfSpeech: "noun",
  level: "B1",
  ukIpa: "/ˈskɒləʃɪp/",
  usIpa: "/ˈskɑːlərʃɪp/",
  example: "She won a scholarship to study abroad.",
  definition: "Money awarded to support a student's education.",
  meaning: "học bổng"
}
];

let current = 0;

function renderWord() {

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

  const progress =
    ((current + 1) / words.length) * 100;

  document.querySelector(".progress-bar").style.width =
    progress + "%";
}

function nextWord() {
  current++;

  if (current >= words.length) {
    current = 0;
  }

  renderWord();
}

function prevWord() {
  current--;

  if (current < 0) {
    current = words.length - 1;
  }

  renderWord();
}

function speakUK() {
  const speech =
    new SpeechSynthesisUtterance(words[current].word);

  speech.lang = "en-GB";
  speechSynthesis.speak(speech);
}

function speakUS() {
  const speech =
    new SpeechSynthesisUtterance(words[current].word);

  speech.lang = "en-US";
  speechSynthesis.speak(speech);
}

renderWord();
