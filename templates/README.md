# Templates
A template is a recipe a new project starts from: `python -m engine new "Name" --template <folder>`.
It is copied into `projects/<p>/template/` and every step's playbook reads it.

Each template folder has `template.md` (format, structure, pacing, looks, sound, captions) and may hold
HyperFrames compositions (`*.html`) to reuse. Templates grow from finished projects: after step 7, Claude
proposes turning an approved video into a template, and your approved changes keep refining them.
