export const formatExplanation = (text: string) => {
  return text
    .replace(/\\n/g, "\n")
    .replace(/\n+/g, "\n")
    .replace(/^\d+\.\s*/gm, "")
    .replace(/^\*\s*/gm, "")
    .replace(/\*\s*$/gm, "")
    .replace(
      /^(STEP-BY-STEP EXPLANATION:|ANSWER:|KEY INSIGHT:|EXPLANATION:|RESULT:|SUMMARY:)\s*/gim,
      ""
    )
    .replace(/:\s*$/gm, "")
    .replace(/\n\s*\n/g, "\n\n")
    .trim();
};


