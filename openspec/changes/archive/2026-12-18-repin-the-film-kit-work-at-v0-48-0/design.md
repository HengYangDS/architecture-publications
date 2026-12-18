## Context

See [proposal.md](proposal.md). `archpub check --repo <checkout> --against 08525c93`, run with Architecture
Publisher 0.30.0 on 2026-12-18, lists 70 commits; of the 219 files in scope at v0.47.1, 156 are unchanged, 60
are modified, 3 moved and none deleted; one file is new, `src/filmkit/script.py`, which no component claims
yet. In each language, 262 citations are the same in 113, shifted in 130, moved in 1 and touched in 18; 20
components and 53 relations cite changed files; nothing is refused and no file is uncovered. Both language
worklists agree.

Four touched citations no longer hold the text they were chosen for: `spec-sound` (the old `[picture]`
and chapter constants in `specification.py` are gone), `film-editions` (the editions paragraph moved in
`film.py`), `derivation-way` (`uncaptioned_way` lost its `native` argument and moved up four lines) and
`clean-clone-doc` (the docstring grew four lines). The other fourteen touched citations keep their ranges.
Two claims name keys the release withdrew: the guide's route and picture-render rows and the model's
`picture-rendering` details say a film declares software capture and names editions in `[picture]
native_uncaptioned`, where `[editions.<code>]` now declares `uncaptioned_picture = "derived"` or `"rendered"`.

## Goals / Non-Goals

**Goals:** the work describes v0.48.0, with every claim cited at it and every file in scope owned.

**Non-Goals:** no component, relation or view is added or removed, and no claim about behavior the release did
not change is rewritten. The new film skeleton, the moved clarity and sound lines and the run guard are
described only where an existing claim named the withdrawn keys or cited a changed range.

## Decisions

1. Move each shifted citation and the moved `clarity-doc` mechanically from the worklist; reread the 20
   components and 53 relations and change their details and labels only where the release made them false.
   - Rests on: the worklists in both languages, which agree.
   - Considered: rewriting the guide's claims from scratch.
   - Chosen because: every shifted range holds the same text at the new pin, and the component details and
     relation labels still describe their files, save `picture-rendering.derives` and `engine-package.version`.
2. Correct the four touched citations whose ranges moved: `spec-sound` to `specification.py` 10:21 (the sample
   rate, frame rate, credits length, author, program level, chapter card and H.264 levels), `film-editions` to
   `film.py` 531:535, `derivation-way` to `derivation.py` 107:125 and `clean-clone-doc` to `clean_clone.py`
   1:18. The other touched citations keep their ranges, whose new text still supports the claim.
   - Rests on: the source at `cf4af95b` read line by line at each range.
   - Considered: keeping the old ranges.
   - Chosen because: each old range no longer holds the text the claim cites, and a range ending mid-sentence
     misleads a reader.
3. Rewrite the two guide rows and the model's `derives` detail to the per-edition `uncaptioned_picture`
   declaration: an edition declaring `derived` derives its uncaptioned picture from a captioned picture of the
   pinned canvas build, and one declaring `rendered`, or declaring none, renders it from its own stage.
   - Rests on: `derivation.py` 1:48 and 107:125 at `cf4af95b`, and the 0.48.0 changelog.
   - Considered: leaving the software-capture sentence and citing the new docstring.
   - Chosen because: `[picture] capture` and `[picture] native_uncaptioned` are withdrawn, and the new
     docstring says the opposite of the old sentence.
4. Give `src/filmkit/script.py` to film-and-editions, which already owns the top-level `src/filmkit/*.py`
   modules that read the declaration (`film.py`, `production.py`, `specification.py`, `edition_texts.py`).
   - Rests on: `script.py` reading an edition's script against the declaration's `[[chapters]]` for `film.py`,
     `edition_texts.py`, `delivery/packaging.py` and others.
   - Considered: giving it to word-checks, the other owner of top-level modules (`concepts.py`, `check.py`).
   - Chosen because: the module joins the film declaration to each edition's script, which is the declaration
     side of film-and-editions, and both components' details leave it true.
5. Give 0.48.0 a timeline event in the engine lane and count forty-six releases that changed how a film is
   made in the history paragraph.
   - Rests on: the guide's rule that the timeline shows releases that changed how a film is made; 0.48.0
     changes the film's declaration layout, withdraws GitLab and fixes the clean-clone check and run guard.
   - Considered: leaving 0.48.0 off the timeline.
   - Chosen because: films adopt the release with a migration of their declaration and scripts.
6. Name 220 owned files and v0.48.0 in the README, the term table, the answer line and the model's scope;
   state 0.48.0 in `engine-package.version`; drop `.gitlab-ci.yml` from the coverage exclusions.
   - Rests on: `VERSION` at `cf4af95b` reads 0.48.0 and the file is absent from its tree.
   - Considered: keeping the exclusion, which matches no file now.
   - Chosen because: the exclusion's reason names a pipeline the release removed.

## Risks / Trade-offs

- [Film Kit releases again before this lane lands] → re-run the worklist against the newest tag before the
  proof.
