import nlp from "compromise";

const keywordList = [
    "react", "node.js", "mongodb", "express",
    "javascript", "typescript", "python", "java",
    "html", "css", "docker", "kubernetes",
    "aws", "azure", "git", "rest api",
    "agile", "scrum", "leadership", "communication", 
    "tailwind", "mui"
  ];

const aiLikeKeywords = async (jobDescription) => {
  const text = jobDescription.toLowerCase();

  return keywordList.filter(k => text.includes(k));
};

const nlpKeywords = async (jobDescription) => {
  const doc = nlp(jobDescription);

  return doc
    .nouns()
    .out("array")
    .map(word => word.toLowerCase());
};

export const extractKeywords = async (jobDescription) => {
  const list1 = await aiLikeKeywords(jobDescription);
  const list2 = await nlpKeywords(jobDescription);

  const combined = [...list1, ...list2];

  const cleaned = combined
    .map(word =>
      word
        .toLowerCase()
        .replace(/[^a-z0-9.+# ]/g, "")
        .trim()
    )
    .filter(word =>
      word.length > 2 &&
      word.length < 20 &&
      (
        !word.includes(" ") || 
        keywordList.includes(word) 
      )
    );

  const unique = [...new Set(cleaned)];


  return unique.map(word =>
    word.charAt(0).toUpperCase() + word.slice(1)
  );
};