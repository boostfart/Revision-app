# Claude handoff — Revision Quest

ChatGPT has created a first-pass bug-fix branch for you to review. You are working alongside ChatGPT on the same Revision-app project; please act as an independent code reviewer, not as an unrelated replacement developer.

## Branch
`fix/quiz-scoring-and-review`

## What ChatGPT changed in index.html
- Corrected the `1 + 6` answer key from option index 2 (8) to option index 1 (7).
- Replaced the biased random sort with Fisher–Yates shuffling.
- Removed duplicated question-pool multiplication. A skill now refuses to run a diagnostic when its own question bank has fewer than three questions, instead of granting progress with generic placeholder questions.
- Added guarded localStorage loading/saving and a new `rq-v3` storage key.
- Full quiz attempts are recorded in an attempts array; review attempts do not overwrite the stored skill score.
- The stored score keeps the best full-quiz score.
- Review questions are drawn from the missed questions; after review the learner is prompted to take a fresh full quiz.
- Completing a lesson records lesson completion before allowing a retry.

## Please review carefully
This is a first-pass patch, not a claim that the whole app is finished. In particular:
1. Check all changed flows for logic errors and run the app/tests if possible.
2. Check the score bands. The intended design needs explicit boundaries for every percentage; propose a consistent mapping for the user's original 90–100 / 60–80 / 0–50 bands and the gaps between them.
3. Check that a fresh full quiz after a review is genuinely fresh and that review results never unlock a branch.
4. Check lesson gating, especially whether a learner can close a lesson and bypass it.
5. Check the data model and ensure skills with no real question bank remain unassessed.
6. Do not add generic placeholder questions or invent subject content.
7. Report any regressions or further fixes you recommend before making broad visual or architectural changes.

## Collaboration
Please return a concise review with:
- confirmed fixes,
- remaining bugs,
- exact file/line references,
- recommended next patch.

Do not overwrite the default branch. Work on this branch or propose changes for ChatGPT to review first.
