## 2025-05-23 - Accessibility in Steppers
**Learning:** Progress indicators often lack semantic structure (<nav>, <ol>) and ARIA roles (aria-current), relying only on visual cues.
**Action:** Always wrap steppers in <nav aria-label="Progress"> and use <ol> for steps. Mark the active step with aria-current="step" and provide screen-reader text for completion status.
