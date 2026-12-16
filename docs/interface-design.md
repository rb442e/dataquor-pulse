# User interface design

Design a responsive, mobile-first progressive web app. Follow the system's light or dark theme by default and allow a manual override. Use bottom navigation on mobile and a sidebar on desktop.

| Section | Reader task                                                    |
| ------- | -------------------------------------------------------------- |
| Today   | Scan the shared daily edition.                                 |
| Explore | Search the historical knowledge library by keyword or meaning. |
| Experts | Find speakers and follow their work.                           |
| Events  | Browse conferences and workshops.                              |
| Saved   | Return to a personal collection.                               |

## From scanning to watching

Keep keyword search in the app header on both the talk list and watch view. Use topic chips for quick category filtering, and retain the current collection and query when moving between results and a video.

Use the compact vertical layout in the [sample edition](application-preview.md), inspired by Yahoo Finance. Place search and category filters above the list. Each row has a bold title and short description on the left, followed by speaker, event, publication date and permitted view count. Place the original thumbnail and duration on the right when available. Avoid advertisements, market charts and large grids.

Show the presentation date separately when available and flag older material. Selecting a talk opens a dedicated watch view with one official embedded player, identifying details and the technical brief when available. Place related talks in a list beside the player on wide screens and below it on mobile. Offer a direct link to the source and clearly label an unavailable brief.

## Finding and following talks

Support natural-language queries such as “How do I reduce hallucinations in multi-agent RAG applications?” Offer speaker, topic, conference, date, duration and difficulty filters. **My Topics** follows topics, experts and conferences independently of **Today**.

Keep notes and progress private and optional. Include watch later, partially watched, watched and completed. Offer an opt-in morning email with summaries and direct links once a suitable delivery method is available.

The future public product allows anonymous browsing, searching and watching. Synchronized personal features require sign-in. The local access model remains open.

[Decision log, Q24-Q32](decision-log.md) · [Documentation index](dataquor-ai-radar.md)
