# Changelog

All notable changes to `theory-docs` will be documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.2.1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.2.0...theory-docs-v2.2.1) (2026-12-17)


### Bug Fixes

* **theory-mcp:** require a patched MCP SDK version ([73af9f6](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/73af9f6c56d8ebd19cc3c51630f91d09147d49e0))

## [2.2.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.1.1...theory-docs-v2.2.0) (2026-09-14)


### Features

* **theory-docs:** add Watch Releases CTA to the changelog page ([d4f5b68](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/d4f5b68d29d5d6435c0b69ff78e2b0be66d5a907))

## [2.1.1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.1.0...theory-docs-v2.1.1) (2026-09-14)


### Bug Fixes

* **deps:** patch 12 security advisories across 8 packages ([4e63385](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/4e6338582e72bd1c35b7a5f0fb701701f2244b85))

## [2.1.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.0.2...theory-docs-v2.1.0) (2026-09-01)


### Features

* **theory-mcp:** expose diatonic scale spelling as MCP tools ([d53af3b](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/d53af3bb44432f5ccdf60903e29c8dd2e756a52c))
* **theory-mcp:** expose get_spelled_accidental_count as an MCP tool ([f9cae84](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f9cae8423d43e7a67a6e9223732dcbf414eff86e))


### Bug Fixes

* **theory-docs:** render plain string results as clean inline code ([245571a](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/245571af263e8542f55d0771501bac341bbb5337))
* **theory-docs:** show the spelled-as-selected count in the Key Signatures explorer ([57f6aa0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/57f6aa07a81c6a15c13fe8374e1ee80f8ff311b9))

## [2.0.2](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.0.1...theory-docs-v2.0.2) (2026-08-02)


### Bug Fixes

* **theory-docs:** open external footer/social links in a new tab ([e4b3597](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/e4b359702e219a592150bfbb6a455bce32e9e1f2))
* **theory-docs:** replace PK text mark with a play-triangle icon ([018d301](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/018d301531ec835d419a870e6e3239c91c74b242))

## [2.0.1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v2.0.0...theory-docs-v2.0.1) (2026-08-01)


### Bug Fixes

* resolve 15 dependency vulnerabilities flagged by Socket scan ([53451b5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/53451b560ce894ce29963cf7c9654bbb1a92496b))

## [2.0.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.6.0...theory-docs-v2.0.0) (2026-08-01)


### ⚠ BREAKING CHANGES

* **theory,theory-mcp:** detectChord no longer exists; detect_chord MCP tool no longer exists. Both are pre-release (this PR hasn't merged yet), so there are no external consumers to migrate.

### Features

* **theory-docs:** add detectChords card to the chords playground ([7c2c06f](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/7c2c06f1359760731bb2b329f041cb334cf43ee9))
* **theory,theory-mcp:** rename detectChord to detectChords, return all matching roots ([6512d9a](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/6512d9a2b0a474f0877d1dbc41fcf988e115de69))


### Bug Fixes

* clarify detectChords description and show explicit input in playground demo ([f573603](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f5736030b4ca56754c23a0ad044e502a064885ff))
* **theory-docs:** show input notes above the result in detectChords playground demo ([0fd4611](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/0fd46118e8280c435e5bc61bfd17360c40453098))
* **theory-mcp,theory:** correct detectChord's ambiguity claim, accept flats in detect_chord ([4d74483](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/4d744839e390c93adbd3faf94260e4c66254c2f4))
* **theory,theory-mcp,theory-docs:** fix doc staleness found in code review ([88a1097](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/88a10973a32fcced0f51afeb160613d5928d0ff3))

## [1.6.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.5.3...theory-docs-v1.6.0) (2026-07-28)


### Features

* **theory-docs:** add changelog page ([07360d5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/07360d59fd41dc0e0573a7e387c192bade52ca01))
* **theory-docs:** add Why MCP page ([f3c2719](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f3c27192845db3ee4188e3c17a7172c04011fba9))


### Bug Fixes

* **theory-docs:** link PlayByKey and @playbykey/theory-mcp on Why Use MCP page ([7429d27](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/7429d279c79958157414c69bcc70235832cfd13c))
* **theory-docs:** restyle changelog page as nested list, no code font ([3c326e7](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/3c326e7d4f679ccd871dacc98dd885a79ab6ee6b))
* **theory-docs:** rewrite Why Use MCP page ([6c30d8b](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/6c30d8b4de6b6e214f7a5da2ed4379f7423df5ea))

## [1.5.3](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.5.2...theory-docs-v1.5.3) (2026-07-28)


### Bug Fixes

* **theory-docs:** add missing pages to README docs-structure table ([ee1c4e1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/ee1c4e11bf515d18b50ba1b28c9d7229ccdde24d))
* **theory-docs:** add sameAs to the SoftwareApplication schema ([5eec17d](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/5eec17d9d95ff3964884a6e48b71f7f9f5db5815))
* **theory-docs:** footer links, homepage rebrand, and header logo ([d32fa62](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/d32fa6293758e9d896d9d2ca7f5a15b0057210ad))
* **theory-docs:** rebrand homepage hero and swap header logo ([2270e06](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/2270e060f3bd62ec916ebf7248fd8e1ebaec6896))
* **theory-docs:** redesign footer as a PlayByKey CTA ([d7a8b45](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/d7a8b453ad2b7f0aa9d6e7569a9d88d8524d887f))
* **theory-docs:** rename sidebar section label to Music Theory Engine ([2de42cc](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/2de42ccb35d4576a28145aa79d08d9ca70f2597e))
* **theory-docs:** rename site title to Music Theory Engine ([96da7f5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/96da7f5dd3bbb4708d4b7c4fdaf8dca084610b09))
* **theory-docs:** revert footer CTA, back to plain tagline ([71f0d5f](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/71f0d5fdc77480c670d0557d1337c6d42c8ed7f2))

## [1.5.2](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.5.1...theory-docs-v1.5.2) (2026-07-28)

### Bug Fixes

- **theory-docs:** keep brand-forward og:title, not the SEO-keyword one ([29440ce](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/29440ce829757edd8537de4a3cfccf7e66e2cda4))
- **theory-docs:** target SEO keywords in MCP page title and homepage description ([dff7aff](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/dff7aff8e2609ae02e3ce00dd4c855978960b255))

## [1.5.1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.5.0...theory-docs-v1.5.1) (2026-07-23)

### Bug Fixes

- **theory-docs:** fix pre-existing color-contrast and keyboard-focus issues ([3620417](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/36204179dbd5c44572cf970073ddec4ca893890d))

## [1.5.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.4.0...theory-docs-v1.5.0) (2026-07-23)

### Features

- **theory-docs:** add Transposition, MIDI & Frequency docs pages, update Scales page ([f628d7a](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f628d7a00ce854bf19800beed7d095cd84c7dfcf))

### Bug Fixes

- **theory-docs:** fix TOC scroll-spy never highlighting a page's last heading ([f3a61b7](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f3a61b7f5e29f55c983002be24a81ee4596fdf1b))
- **theory-docs:** reduce TOC scroll-spy padding from 40vh to 15vh ([ef0264b](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/ef0264b3e29826a783a1e6e32281b731a2c25f58))

## [1.4.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.3.0...theory-docs-v1.4.0) (2026-07-21)

### Features

- **theory-docs:** add Chords and Progressions docs pages ([5c3669a](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/5c3669a049f4fa7cbe210c64a33734c08dd521c8))

### Bug Fixes

- **theory-docs:** add Chords and Progressions to the /mcp/ tool reference ([a9e33ac](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/a9e33ac75db76902ebce7ead63d22f72cb4faa35))
- **theory-docs:** remove unsafe numeric cast in ChordsPlayground ([c2432a9](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/c2432a96fa863d88991ded3c45d51827b49e6669))
- **theory-docs:** return Chord objects from playground results, tighten prose ([9697811](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/96978118b1f4dac37c504a7fb22b372bf8211f15))

## [1.3.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.2.1...theory-docs-v1.3.0) (2026-07-15)

### Features

- **theory-docs:** document key-signature quality, flat-name input, and note-spelling functions ([53c10fc](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/53c10fc90732161509a65f3f1a466ef0bece45a9))
- **theory-docs:** use brand icons for PlayByKey and npm header links ([4911e81](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/4911e81186cf3055bd3aea3e0d5ccf70e5b7be55))

### Bug Fixes

- **theory-docs:** use PlayByKey's blue PK icon, not the site's own orange favicon ([aed22bc](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/aed22bc8d67b6a06488d1ac64320a76d29723d20))

## [1.2.1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.2.0...theory-docs-v1.2.1) (2026-07-11)

### Bug Fixes

- register theory-mcp for Claude Code via project-scoped .mcp.json ([#69](https://github.com/DigitalBrewLLC/playbykey-dev-tools/issues/69)) ([4004034](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/4004034e9ee73cd09d3e505c73925afc111f71fd))

## [1.2.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.1.0...theory-docs-v1.2.0) (2026-07-11)

### Features

- cross-link playbykey.com from theory-docs and npm README ([#63](https://github.com/DigitalBrewLLC/playbykey-dev-tools/issues/63)) ([614e78e](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/614e78e5a86cab382786421f5f2b1d024d57dd9f))

## [1.1.0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/compare/theory-docs-v1.0.0...theory-docs-v1.1.0) (2026-07-10)

### Features

- add @playbykey/theory-mcp MCP server ([5407632](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/5407632ba83454bdeb97b8caae443ca3790ec102))
- add @playbykey/theory-mcp MCP server ([5407632](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/5407632ba83454bdeb97b8caae443ca3790ec102))

## 1.0.0 (2026-07-09)

### Features

- **task-02-scaffold-theory-docs:** scaffold Astro Starlight site in packages/theory-docs ([#7](https://github.com/DigitalBrewLLC/playbykey-dev-tools/issues/7)) ([6a084c8](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/6a084c8a6f01f1ebb29d16e69aa94818f77348da))
- **task-03-workspace-wiring:** add @playbykey/theory workspace dependency to theory-docs ([#8](https://github.com/DigitalBrewLLC/playbykey-dev-tools/issues/8)) ([03499df](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/03499df4a75f6daf10a70468b3b31fef66235f22))
- **task-04-playbykey-branding:** apply DM Sans and amber accent to Starlight ([#9](https://github.com/DigitalBrewLLC/playbykey-dev-tools/issues/9)) ([bcd01e3](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/bcd01e36ca1308bf90d057fd3328a5744ed0b953))
- **task-05-playground-ui-components:** add shared live-reactive playground UI components ([dfd31b4](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/dfd31b4218eaddc90350098020a7ef908f74a7c8))
- **task-06-engine-playground:** add live Engine playground and documentation page ([294e703](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/294e703a7e66fc339ab5656efab70162f16bb14e))
- **task-07-intervals-playground:** add live Intervals playground and documentation page ([c36405c](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/c36405c0293db20576ebafe345b7c9137fced038))
- **task-08-scales-playground:** add live Scales playground and documentation page ([05bca97](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/05bca9766569da848268c2f1c5400b71c59abc93))
- **task-09-constants-page:** add live constants reference page with ConstantDisplay ([429b91c](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/429b91c3a322f564aff187678a6f05fbfd04e45b))
- **task-10-getting-started-page:** write Getting Started overview for theory-docs ([8ee1ef6](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/8ee1ef666eb1c82036e411c90cb44f0969520391))
- **theory-docs:** add amber logo icon and branded OG image ([0449697](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/0449697f79f9b343094f27ffd069af6a9a345762))
- **theory-docs:** add interactive explorer components for all constants sections ([60a34c5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/60a34c503b73114e4b59207a7d86238fc3c32839))
- **theory-docs:** add interactive explorer components for all constants sections ([3076dc9](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/3076dc962b5260d2c7d413db2000eba0a3421ce9))
- **theory-docs:** add ModeExplorer interactive playground component ([41607f5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/41607f5a5b08c9507e147dc2915ec0665401b762))
- **theory-docs:** add ModeExplorer interactive playground component ([3836e82](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/3836e82ea36b3954cc15ecbede43050dca853545))
- **theory-docs:** add technical SEO config and content polish pass ([b615406](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/b6154061ad8ffad6f6a20173e0f33d38eba134c1))
- **theory-docs:** content SEO tighten ([8b0e6ce](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/8b0e6ce8cb74c1ba5bed0eb5a48e126640d73790))
- **theory-docs:** content SEO tighten — titles, meta, copy, and structured data ([43577e0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/43577e0ffba77cd3306ecd66fc58f66f21f675b7))
- **theory-docs:** replace Modes section with ModeExplorer component ([e4d8856](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/e4d8856fb4f86cae25bae145216c933ceefc97b2))
- **theory-docs:** replace Modes section with ModeExplorer component ([336af5c](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/336af5cce3b02ddafb01b2609aa8592ad67d6bc3))
- **theory-docs:** replace remaining ConstantDisplay blocks with MDX tables ([485023b](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/485023bf0e607d72fc8f1fda8390e80b870b6ab4))
- **theory-docs:** replace remaining ConstantDisplay blocks with MDX tables ([12214ce](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/12214ce3d689fe771e1e0c2f5e619b028bc89651))
- **theory-docs:** SEO polish — OG tags, H2 keywords, internal links, npm metadata ([3a6ad04](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/3a6ad04f8a97ad8f5fb4a9fa6c09173a55056984))
- **theory-docs:** technical SEO config and content polish ([c883bb0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/c883bb0fc02d2e055f436bb503efc502d4b6bb46))
- **theory-docs:** update all playground and explorer components for simplified scale and interval APIs ([9a433ad](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/9a433adca6023b3f9d15489f9ba2c1d4fba52770))
- **theory-docs:** update scales playground and explorer for pentatonic-major/minor API ([bbe6218](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/bbe6218e84013483bb6df9c964cfa80495ba6e1f))
- **theory-docs:** update Starlight config for launch ([2db6e50](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/2db6e50e72cc41dff696cf71f71c4e0d92550ae4))
- **theory:** pentatonic-major/minor — explicit ScaleTypes, PentatonicType, and note-returning getPentatonicDegrees ([2d1a3f1](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/2d1a3f18966300bf846ebb7b75f5142d0e9db45f))
- **theory:** remove mode from interval/scale APIs; rename ScaleType 'mode' to 'major' ([2104ab2](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/2104ab26b1b80a686a7e650ed1686bfb867932d0))

### Bug Fixes

- **theory-docs:** align all playground control rows to flex-end ([fea8162](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/fea8162b0b164cca3d680f3123bede1fa01d06ef))
- **theory-docs:** align FunctionCard controls row to flex-end to fix label drift ([9b5c8c9](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/9b5c8c9d84eaea4aa6e593426fb058b5588a1102))
- **theory-docs:** align PentatonicType select styles with NoteSelect component ([d63bac3](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/d63bac3b64e3f8886710fb5e1fb37ab7713ec111))
- **theory-docs:** correct contrast on code signatures and accent text in light mode ([83fcde5](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/83fcde59b9718313dc94c5fc119d9640cc8aff51))
- **theory-docs:** light gray code snippet background in light mode ([542483e](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/542483e2449c43ccd4a2f802147ac82b24fc9d60))
- **theory-docs:** light mode contrast + Playwright a11y suite ([eaceb7a](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/eaceb7ab7dac252eab57e41ebb6679e647d6dc57))
- **theory-docs:** replace stale getDerivedScaleNotes ref with getScaleNotes in constants.mdx ([5fef6d0](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/5fef6d0071f18d4ed0a4daf3e5ad154e48c404d4))
- **theory-docs:** restore --sl-color-black light-mode inversion; add --color-code-bg token ([f53ed80](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/f53ed80c91ab9ef0b5d05596e6f3fe6be2782cda))
- **theory-docs:** restore Starlight light-mode color inversion and amber Aside brand ([302a4e6](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/302a4e652404f913995a98e999c2df51c48990ba))
- **theory-docs:** update UI selects to use new theory constant names ([c831488](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/c831488f8133db70cd57815f71e3d3cef35105a2))
- **theory-docs:** upgrade CodeSnippet to support multi-line arrays, fix overflow and responsive layout ([abd653e](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/abd653e4a783147521506761f10048c4f90519e0))
- **theory:** export PentatonicTypes; update all docs components for getModeNotes/getScaleNotes rename ([4e36851](https://github.com/DigitalBrewLLC/playbykey-dev-tools/commit/4e368512764aba45e992f81951fe5500831561b4))

## [Unreleased]

Changes will be logged here on first release.
