# Official Translator for the Coquis Community

Official instrument of the Bureau of Coquisian Correspondence for the transliteration of text between the Terran script and the Standard Coquisian Alphabet.

Official Channel — Authenticated by the Ministry of Technology and Data
Technical Reference Edition, maintained jointly with the Department of Linguistics, Philology, and Grammar, National University Ácaros Panetonni

---

## Preamble

Language is the first instrument of sovereignty. Before borders, before law, a people is bound together by the sounds and signs it agrees to share. The Standard Coquisian Alphabet was not devised as ornament, but as inheritance — a written form proper to the nation of Coquis, distinct from the Terran script yet answerable to it, so that no citizen need choose between the tongue of their ancestors and the tongue of their record-keeping.

This translator exists so that inheritance need not be a burden of memory alone. It was commissioned jointly by the Ministry of Technology and Data and the Department of Linguistics, Philology, and Grammar of the National University Ácaros Panetonni, and it is offered to the Coquisian people as a public, verified, and permanent utility — not a novelty, but an organ of civic infrastructure, engineered to the same standard of rigor as any instrument of state record.

What follows is the complete technical account of that instrument: its architecture, its governing logic, its data structures, and the disciplines by which its correctness is to be maintained.

## Table of Contents

1. Purpose and Scope
2. System Architecture
3. File Structure
4. The Standard Coquisian Alphabet — Canonical Table
5. Translation Engine — Algorithmic Specification
6. Interface Components and State Model
7. Interaction Model and Event Flow
8. Visual and Typographic Doctrine
9. Accessibility Provisions
10. Responsive Behavior
11. Data Handling and Sovereignty of Information
12. Known Limitations and Edge Cases
13. Extension and Maintenance Guidance
14. Institutional Authority
15. Glossary

---

## 1. Purpose and Scope

The application renders text between two systems of writing:

- **Terran to Coquisian** — the transliteration of Latin-script text into the glyphs of the Standard Coquisian Alphabet.
- **Coquisian to Terran** — the reverse operation, restoring Coquisian glyphs to their Terran equivalents.

Both directions are computed in real time, without submission or delay, so that the citizen may compose, verify, and correct in a single unbroken act. The instrument is deliberately narrow in scope: it performs character-level transliteration only. It does not translate meaning between languages, does not correct grammar, and does not adjudicate the correctness of Coquisian usage — that authority rests with the Department of Linguistics alone. The translator is a scribe, not a magistrate.

## 2. System Architecture

The instrument is constructed as a self-contained client-side application, requiring no server-side computation for its core function. This is a deliberate architectural choice, consistent with the principle that a citizen's correspondence should not be dependent upon the continuous availability of state infrastructure to be rendered.

The architecture consists of three cooperating layers:

| Layer | File | Responsibility |
|---|---|---|
| Presentation | `index.html` | Semantic structure, document panels, institutional seal, accessibility scaffolding |
| Appearance | `style.css` | Visual identity, layout geometry, responsive rules, motion and state styling |
| Behavior | `script.js` | The dictionary, the translation engine, event binding, and interface state management |

No build process, transpilation step, or external runtime dependency is required. The application is written in standard HTML5, CSS3, and unmodified JavaScript, and may therefore be audited in its entirety by any competent reader without recourse to tooling.

## 3. File Structure

```
.
├── index.html      Page structure and institutional seal
├── style.css       Visual identity: dark theme, panels, seal, responsiveness
├── script.js       Translation logic, Coquisian dictionary, interactions
└── assets/
    ├── logo.png     Emblem of the Bureau
    └── favicon.png  Browser tab icon
```

The absence of a build directory, package manifest, or dependency lockfile is intentional. The instrument is delivered as it is read.

## 4. The Standard Coquisian Alphabet — Canonical Table

The following table constitutes the authoritative correspondence between the Terran script and the Standard Coquisian Alphabet, as maintained by the Department of Linguistics, Philology, and Grammar. It is encoded in the application as a single object of twenty-six entries, mapping each lowercase Terran letter to exactly one Coquisian glyph.

| Terran | Coquisian | Terran | Coquisian | Terran | Coquisian |
|:---:|:---:|:---:|:---:|:---:|:---:|
| a | ᔑ | j | ⋮ | s | ᓭ |
| b | ʖ | k | ꖌ | t | ℸ |
| c | ᓵ | l | ꖎ | u | ⚍ |
| d | ↸ | m | ᒲ | v | ⍊ |
| e | ᒷ | n | リ | w | ∴ |
| f | ⎓ | o | 𝙹 | x | ̇/ |
| g | ⊣ | p | !¡ | y | \|\| |
| h | ⍑ | q | ᑑ | z | ⨅ |
| i | ╎ | r | ∷ | | |

Of note to the technically minded: three of these correspondences — those for **p**, **x**, and **y** — are not single Unicode code points but compound sequences of two characters (`!¡`, `̇/`, `||`). This is not an error of transcription but a structural feature of the Standard Coquisian Alphabet as codified, and it governs the design of the reverse-translation algorithm described in Section 5.

## 5. Translation Engine — Algorithmic Specification

### 5.1 Forward Transliteration (Terran → Coquisian)

The forward operation is computed in linear time, `O(n)` in the length of the source text. The source string is first normalized to lowercase, then traversed one character at a time. For each character, the dictionary is consulted by direct key lookup:

- If the character exists as a key in the dictionary, its corresponding glyph is substituted, and the character is counted toward the glyph total reported to the citizen.
- If no correspondence exists — as with numerals, punctuation, or whitespace — the character is preserved unaltered in the rendered output, and is not counted.

Each resulting character or glyph is wrapped in an individual `<span>` element, permitting the interface to apply a distinct visual treatment — a brief luminous animation — to every unit of converted text, so that the act of transliteration is made visible to the eye as well as legible to the mind.

### 5.2 Reverse Transliteration (Coquisian → Terran)

The reverse operation is more delicate, owing to the compound glyphs described in Section 4, and is therefore governed by a stricter discipline.

A second table is derived programmatically from the primary dictionary at load time — never maintained by hand, so that the two directions can never fall out of correspondence with one another. This derived table is sorted by descending glyph length, placing all two-character sequences before any single-character glyph.

The traversal then proceeds as follows, for a source index `i` beginning at zero:

1. For each candidate entry in the length-sorted table, test whether the source text, beginning at position `i`, starts with that entry's glyph.
2. Upon the first match — necessarily the longest possible match, by construction of the ordering — emit the corresponding Terran letter, advance `i` by the length of the matched glyph, and record one glyph toward the total.
3. If no entry matches at position `i`, emit the single character found there unaltered, and advance `i` by one.

This ordering discipline — longest match before shortest — is the single most consequential design decision in the engine. Without it, a compound glyph such as that for **p** could be misread as an unrelated character followed by a stray symbol, corrupting the reconstructed text. The Department of Linguistics has confirmed this method as the correct treatment of compound Coquisian graphemes.

### 5.3 Complexity and Performance

Both directions operate in time linear to the length of the input, with the reverse direction bearing a small constant-factor overhead proportional to the number of dictionary entries examined per position (bounded by twenty-six). For text of the length ordinarily submitted through this instrument — correspondence, record, and civic documentation — this overhead is immaterial. No caching, memoization, or precompiled automaton has been judged necessary at this scale; should the instrument ever be extended to bulk document processing, the construction of a trie or Aho-Corasick automaton over the glyph set would be the appropriate next refinement.

## 6. Interface Components and State Model

The interface holds a single piece of authoritative state: the current **direction** of translation, represented internally as one of two values, `toCoquisian` or `toHuman`. Every visible element of the console — the active toggle, the placeholder text, the hint label, the behavior of the translation function itself — is derived from this one variable, and is updated in a single coordinated procedure whenever the direction changes. There is no hidden or duplicated state; the interface cannot, by construction, display one direction while computing another.

The principal components are:

- **Doc. 01 — Source**, an editable text field accepting citizen input.
- **Doc. 02 — Rendered**, a read-only display region reflecting the computed output, together with a live glyph count.
- **The direction toggle**, a three-part control offering explicit selection of either direction and a central reversal function.
- **The conversion rail**, a vertical (or, in narrow viewports, horizontal) indicator whose illumination signals that a translation is currently active and non-empty.
- **The action footer**, offering clipboard transfer and full restoration of the console to its resting state.

## 7. Interaction Model and Event Flow

Translation is not a discrete, requested act but a continuous consequence of composition. An input listener attached to the source field invokes the translation procedure upon every keystroke, so that the rendered panel is never more than one character behind the citizen's intent.

The reversal control performs a compound operation of some subtlety: it captures the current rendered output, changes the direction of translation, and — where the output panel held genuine content rather than its placeholder text — transposes that captured output into the now-empty source field and immediately re-translates it. The effect, to the citizen, is that of a single document turning over upon itself, Terran becoming Coquisian and Coquisian becoming Terran in one unbroken gesture, without loss of the text under consideration.

Where the source field is empty, the interface returns to its resting state: the placeholder notice is restored, the glyph count returns to zero, and the conversion rail is extinguished. No error is raised for empty input; an empty document is, after all, a valid document.

## 8. Visual and Typographic Doctrine

The visual language of the instrument is deliberately restrained, in keeping with the character of an authenticated state channel rather than a commercial product. A near-black field, a faint and irregular starfield, and a single institutional seal in the upper corner establish the setting; no further decoration is admitted.

Two typefaces govern the whole: **Space Mono**, monospaced and unornamented, is reserved for headings, labels, and — critically — for the transliterated text itself, so that Terran and Coquisian characters are rendered with identical weight and rhythm, honoring their equal standing as scripts. **Inter**, a humanist sans, is reserved for explanatory and placeholder prose, marking the distinction between the record and the commentary upon it.

Color is used with similar economy: the palette is substantially monochrome, with a single accent — rendered here in a neutral pale tone rather than a saturated hue — used consistently to indicate active state, whether in the direction toggle, the illuminated conversion rail, or the glow applied to each successfully translated glyph. This restraint is a matter of doctrine as much as taste: an instrument of correspondence should not compete for attention with the correspondence it carries.

## 9. Accessibility Provisions

The document is constructed with regard for citizens who do not, or cannot, perceive it visually. The corner seal, being wholly decorative in its inner detail, is marked with an appropriate role and label at the level of the seal as a whole, while its ornamental substructure is hidden from assistive technology. The rendered output panel is declared as a live region, so that a screen reader announces newly translated content as it appears, without requiring the citizen to seek it out. Interactive controls receive visible focus treatment, so that navigation by keyboard alone remains fully legible. Motion — specifically, the brief luminous animation applied to each translated glyph — is suppressed entirely for citizens who have indicated a system-level preference for reduced motion, in accordance with `prefers-reduced-motion`.

## 10. Responsive Behavior

The console is composed as a three-column arrangement — source, conversion rail, rendered output — under ordinary viewing conditions, and collapses to a single stacked column below a width of 780 pixels, with the conversion rail reorienting from vertical to horizontal to preserve its function as a visual bridge between the two panels rather than a mere ornament. The institutional seal, similarly, is reduced in size and shed of its inscribed text below this threshold, so that it remains present as a mark of authenticity without overwhelming a narrow field. The direction toggle and the action footer likewise reflow to remain fully operable on instruments of modest dimension, consistent with the principle that state services ought not presume the citizen possesses any particular device.

## 11. Data Handling and Sovereignty of Information

No text submitted to this instrument is transmitted beyond the citizen's own device. There is no server-side component, no network request issued in the course of translation, and no persistence of entered text beyond the lifetime of the browser session. The single external network dependency is the retrieval of the two typefaces from Google Fonts at the time the page is loaded; no other resource leaves or enters the instrument during its operation. A citizen's correspondence, however sensitive, is composed and rendered entirely within their own custody. This is regarded by the Ministry of Technology and Data as a baseline requirement of any instrument bearing the seal of the Bureau, not as a distinguishing feature.

## 12. Known Limitations and Edge Cases

In the interest of complete and candid documentation, the following limitations are recorded:

- **Case is not preserved.** The forward direction lowercases all input before translation; the Standard Coquisian Alphabet as presently codified makes no distinction of case, and the reverse direction accordingly yields lowercase Terran text regardless of the case of any original composition.
- **Diacritics and non-Latin characters** outside the twenty-six base letters are passed through unaltered in the forward direction, as no correspondence for them presently exists in the canonical table.
- **Ambiguity in the reverse direction is theoretically possible** should a future revision of the alphabet introduce a compound glyph that is itself a prefix of another; the longest-match discipline described in Section 5.2 guards against this only so long as the sorting invariant is preserved. Any future amendment to the dictionary must be accompanied by re-verification of this invariant.
- **The instrument performs transliteration, not translation.** It offers no judgment upon grammar, orthographic correctness, or meaning, and should not be represented to any citizen as doing so.

## 13. Extension and Maintenance Guidance

Should the Department of Linguistics, Philology, and Grammar amend the Standard Coquisian Alphabet — whether by the addition of new characters, the revision of existing glyphs, or the introduction of further compound forms — the sole authoritative point of amendment is the primary dictionary object within `script.js`. The reverse-lookup table, being derived programmatically, requires no parallel maintenance and will remain correct automatically, provided the longest-match sorting invariant described in Section 5.2 remains in force. No other file need be altered to accommodate a purely lexical revision of the alphabet.

## 14. Institutional Authority

This instrument is issued under the joint authority of:

- **The Ministry of Technology and Data** — responsible for technical implementation, digital infrastructure, and the continued correct operation of the instrument.
- **The Department of Linguistics, Philology, and Grammar, National University Ácaros Panetonni** — responsible for the curation, amendment, and continued validation of the Standard Coquisian Alphabet itself.

A work of the Nation of Coquis.

## 15. Glossary

- **Terran script** — the Latin alphabet, as employed for ordinary civic and administrative correspondence.
- **Standard Coquisian Alphabet (ACP)** — the codified system of glyphs maintained by the Department of Linguistics, Philology, and Grammar, used for Coquisian-script correspondence.
- **Transliteration** — the rendering of text from one writing system into another by correspondence of characters, without translation of meaning.
- **Compound glyph** — a Coquisian character composed of more than one Unicode code point, requiring special treatment in reverse transliteration.
- **Glyph count** — the number of characters in a given operation for which a genuine correspondence was found and applied, as distinct from characters passed through unaltered.

---

*This document is issued for the information and guidance of the public, and for the instruction of any party charged with the maintenance of this instrument. The Standard Coquisian Alphabet remains subject to periodic review by the competent Department of Linguistics, and this record shall be amended to reflect any such review.*