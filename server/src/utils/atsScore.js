

export const calculateATSScore = (resumeKeywords = [], jdKeywords = []) => {

  if (!jdKeywords || jdKeywords.length === 0) {
    return {
      score: 0,
      matched: [],
      missing: []
    };
  }

  const resumeLower = resumeKeywords.map(k => k.toLowerCase());
  
  const matched = [];
  const missing = [];

  jdKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword.toLowerCase())) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  });

  const score = Math.round((matched.length / jdKeywords.length) * 100);

  return {
    score,
    matched,
    missing
  };
};