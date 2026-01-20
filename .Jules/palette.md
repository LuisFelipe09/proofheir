## 2024-05-22 - Semantic Steppers
**Learning:** This project uses custom stepper implementations like in `DelegationCard`. Converting these to semantic `<nav>` and `<ol>` structures with `aria-current="step"` significantly improves screen reader navigation compared to `div` soup. Adding `sr-only` text for "Completed: " provides necessary context that color changes alone don't convey.
**Action:** When implementing or refactoring multi-step wizards in this repo, ensure the step indicator is wrapped in `<nav aria-label="Progress">` and uses an ordered list, eschewing pure `div` structures.
