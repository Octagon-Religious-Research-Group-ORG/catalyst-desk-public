# 🌱 C.A.T.A.L.Y.S.T.'s site: what keeps it running

*Who owns what, what could quietly stop, and how to recover it, written down so none of it depends on anyone's memory.
This file is published beside the site. Draft for ORG's members to review; it changes by ORG's vote like everything else.*

Nothing here costs money. The site is one static page; what it takes is a few things that drift or expire.

## 🧩 The pieces

| Piece | Where it lives | How it goes live |
| --- | --- | --- |
| The source | `Octagon-Religious-Research-Group-ORG/catalyst-desk` (private): `site/`, the art and its generator | A person merges a pull request into `main` |
| The public copy | [`Octagon-Religious-Research-Group-ORG/catalyst-desk-public`](https://github.com/Octagon-Religious-Research-Group-ORG/catalyst-desk-public) (public) | The `sync-public` workflow copies `site/`, the licence files and this file over, after the public-lane tripwire has read every file, and only from `main` |
| The page | GitHub Pages, from `catalyst-desk-public`'s `main`: <https://octagon-religious-research-group-org.github.io/catalyst-desk-public/> | Pages republishes on every push |
| C.A.T.A.L.Y.S.T. itself | ORG's private `discord` repository and ORG's Developer Portal team | Not here: this site only explains the app |

## 🛠️ What needs looking after

| What | Why it matters | What to do |
| --- | --- | --- |
| 🔑 **The deploy key** (`CATALYST_DESK_PUBLIC_DEPLOY_KEY`) | A write key on `catalyst-desk-public` only, held as a secret in the private source. It does not expire and belongs to the repository, not to a person. Without it the sync does nothing and says so in a notice; if the key is removed from `catalyst-desk-public`, the sync fails at the clone step. | Make a new pair and set it with the four provisioning lines at the top of `.github/workflows/sync-public.yml`, then run the workflow once by hand. Remove the old key under `catalyst-desk-public` → Settings → Deploy keys. |
| 📜 **The facts on the page** | Every fact comes from ORG's private Discord kit (`README.md`, `PERSONAS.md`, `APPS-AND-INTEGRATIONS.md`, `SETUP.md`) and from X.A.N.D.E.R.'s `COMMANDS.md`. If C.A.T.A.L.Y.S.T.'s powers, workflows or the `/propose` flow change there, the page is out of date. | Update the page whenever the kit changes. The sections that depend on the kit: *What a catalyst does*, *How a change reaches the server*, *The build window*, *What every build promises*, *Suggest a change*. |
| 🎨 **The art** | `brand/make-art.py` draws the emblem and renders every picture, and keeps the hero emblem inside `site/index.html` in step. The Discord avatar and banner are set by hand in the Developer Portal. | `python3 -I brand/make-art.py` (Pillow, numpy, cairosvg), then commit what it wrote. Upload `brand/discord/avatar-1024.png` and `brand/discord/banner-1360x480.png` only when ORG has chosen them. |
| 🖼️ **The share image** (`site/assets/brand/og.jpg`) | Discord, Telegram, iMessage and others keep their own copy of a link's preview for days. | After changing it, refresh the cached previews: the steps for each app are in ORG's [`SOCIAL-PREVIEWS.md`](https://github.com/Octagon-Religious-Research-Group-ORG/.github/blob/main/SOCIAL-PREVIEWS.md). |
| 🔷 **ORG's mark** (`site/assets/org/avatar-512.png`) | A byte-for-byte copy of `brand-assets/avatar-512.png`, shown once in the footer, unmodified, with clear space. | If ORG's mark changes, copy the new official file over it, unmodified. Never redraw, recolour or crop it. |
| 📄 **The licence files** | `LICENSE` and `LICENSE-CONTENT` are ORG's own files, unchanged. `TRADEMARKS.md` is ORG's, adapted to name C.A.T.A.L.Y.S.T.'s emblem among ORG's marks; it points to orgspirituality.org for questions rather than giving an email address. | When ORG's own files change, copy `LICENSE` and `LICENSE-CONTENT` over unchanged, and carry the change into `TRADEMARKS.md` by hand, keeping the emblem lines. |
| 🔤 **The font** (`site/assets/fonts/`) | Recursive, under the SIL Open Font License (`OFL.txt` beside it). Served from the site itself, so nothing outside can break it or watch who loads it. | Nothing to renew. Keep `OFL.txt` with the font. |
| 🪤 **The tripwire** (`scripts/scan-public-lane.sh` and its self-test) | Byte-for-byte copies of the master in `drasticstatic/my-template`. A copy that drifts stops catching what the master catches. | When the master changes, copy both files again, byte for byte. |
| ⏱️ **GitHub Actions minutes** | The sync runs on ORG's organisation allowance, only when `site/`, the licence files or the workflow change on `main`. | Nothing, unless the allowance runs out; then the page simply waits for the next month. |

## 🤝 If someone steps away

ORG's GitHub organisation owners can do every step above: the deploy key is a repository setting, and no personal token
is involved. Turning the site off: `catalyst-desk-public` → Settings → Pages → unpublish. Nothing about members is
stored anywhere in either repository, so there is nothing else to clean up.

*Not a roadmap: the page changes when ORG's Discord does, and when ORG decides. Last reviewed 2026-12-01.*
