const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;

  if (!sentence) {
    return res.status(400).json({ error: "sentence is required" });
  }

  // Word processing
  const words = sentence.split(/\s+/);
  const uniqueWords = [...new Set(words.map(w => w.toLowerCase()))];

  // Reverse sentence
  const reversedSentence = words.reverse().join(" ");

  res.json({
    word_count: words.length,
    unique_words: uniqueWords,
    reversed_sentence: reversedSentence
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
