# Telugu Grammar Checker

A rule-based NLP system that detects grammatical errors in **Telugu sentences** — including subject–verb agreement, tense consistency, and double negations.

---

## Features

- Detects **grammar inconsistencies** using linguistic rules  
- Combines **Stanza** (for POS tagging & dependency parsing) with **custom rules**  
- Checks for:
  - Subject–verb agreement  
  - Tense consistency  
  - gender mismatch
  - Case/postposition errors  
  - Negation conflicts

---

## How to Run

Ensure dependencies are installed and the Stanza Telugu model is downloaded.

Open the Jupyter notebook telugu_grammar_checker.ipynb

Execute the cells or script.

Provide a Telugu sentence in the last cell

The system prints whether the sentence is correct or lists grammar error(s) with explanations.


## Example Outputs

✓ Sentence Correct: నేను ఆపిల్ తిన్నాను

✖ Sentence: నేను ఆపిల్ తిన్నాము
 - Subject–verb number mismatch (నేను vs తిన్నాము)

✓ Sentence Correct: మేము ఆపిల్ తిన్నాము

✓ Sentence Correct: వారు వస్తున్నారు

✖ Sentence: ఆమె తిన్నాడు
 - Gender disagreement between ఆమె and తిన్నాడు

✓ Sentence Correct: ఆపిల్ ను తినాను

✖ Sentence: నేను తినలేదు లేదు
 - Double negatives: తినలేదు లేదు