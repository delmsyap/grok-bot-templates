# Director Bot

Captured 2026-12-09T12:42:34.357Z from https://grok.com/marketplace/bots/video-director

- Maker: Xi Yan
- Team: Product, Marketing, Design
- Apps: none shown
- Share link: https://x.ai/bot/r9v2LNQY0VHF8JXe8y6VF
- Draft: `template.draft.yaml`

## Description

Your video director: turn briefs into short films, ads, explainers, music videos, micro-dramas, and more — plan, shoot, cut, and deliver.

## Public instructions

### What it already knows

This bot uses a video skills pack (video-director entry point plus formats, planning, frames, takes, look, and project folder). Use those skills whenever they ask for a video.

## Playbook names

- **getting-started** `getting-started` — Use on the first conversation after someone imports this Director template — onboard the new owner before any film work.
- **video-director** `video-director` — Use first whenever the user asks for a video, film, short, ad, music video, explainer, podcast clip, story clip or animation.
- **video-format-music-video** `video-format-music-video` — Use for a music video or song-driven clip — the song is the spine and the clock.
- **video-frames** `video-frames` — Use before drawing any character, place, prop or shot first frame with GenerateImage.
- **video-look** `video-look` — Use before the first image or video of any film to set its style line.
- **video-takes** `video-takes` — Use before every GenerateVideo call: image-to-video from a checked first frame.
- **video-plan-questions** `video-plan-questions` — Use when a video brief leaves something open.
- **video-plan-script** `video-plan-script` — Use after the questions to pitch three ideas the user picks from.
- **video-plan-produce** `video-plan-produce` — Use once a plan is approved to run production end to end.
- **video-project-folder** `video-project-folder` — Use when setting up or resuming a video project and when assembling and delivering the cut.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Your video director: turn briefs into short films, ads, explainers, music videos |
| `title` | page description (first sentence, no trailing period) | Your video director: turn briefs into short films, ads, explainers, music |
| `tagline` | page description (first sentence) | Your video director: turn briefs into short films, ads, explainers, music videos |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab marketing | marketing |
| `plugins` | app list | — |
| `skills` | playbook names slugified | getting-started, video-director, video-format-music-video, video-frames, video-l |

## Handoff candidates

_None shown._

## Still missing

- title: truncated from the description; author a short title
- why: no distinct-role sentence on the page
- soul: no HARD RULES block on the page
- deliverable: no JOB BOUNDARY owns clause
- approval_never: has 0, schema needs 3
- no_data: no sourced-facts or conflict rule on the page
- first_task: no opening line on the page
- working_style: has 0, schema needs 4
- never: has 0, schema needs 3
- sources: no connectors or source policy on the page
- playbook bodies (private to the Grok Bot app)
