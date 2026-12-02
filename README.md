# genaiclub.ro

The GenAIClub.ro website: a static [Hugo](https://gohugo.io) site with a terminal look. Events, agendas, recordings and speakers are plain text files, and the site rebuilds itself on GitHub Pages.

## Run it locally

```sh
brew install hugo          # needs the "extended" build, v0.147+
hugo server -D             # http://localhost:1313, -D also shows drafts
```

## Where things live

| What | File |
|---|---|
| An event (details, agenda, recording) | `content/events/<id>/index.md` |
| Event artwork | `content/events/<id>/art.jpg` (and an optional `thumb.jpg`) |
| Speakers | `data/speakers.yaml` + photo in `assets/speakers/` |
| Home page text, topics, call for speakers | `content/_index.md` |
| Social links, Luma calendar, CFP links | `hugo.toml` → `[params]` |
| Template for new events | `archetypes/events/index.md` |
| Look and behaviour | `layouts/`, `assets/css/main.css`, `assets/js/main.js` |
| Original design mockups | `mockups/` (not part of the site) |

## Add an event

```sh
hugo new content events/spring-2027
```

This creates `content/events/spring-2027/index.md` with every field explained in comments. It starts as `draft: true`, so nothing goes live yet.

1. Fill in `title`, `date` (Bucharest local time), `ends`, `venue` and the description under the `---`.
2. Add the Luma link (`luma.url`). If you also add `luma.event_id` (`evt-…`), the register button opens Luma's checkout pop-up instead of a new tab.
3. Drop an `art.jpg` (roughly 4:3) in the folder.
4. Set `draft: false` and push.

The `<id>` (folder name) becomes the URL: `/events/spring-2027/`.

## Upcoming vs past, and hiding an event

There is no switch to flip: an event is **upcoming** until its end time (`date` + `ends`) has passed, then it moves to the past log automatically. The site rebuilds every night, and the countdown flips to "live now" / "ended" in the browser in the meantime.

The homepage features the earliest upcoming event; `/events/` lists all upcoming dates. Listings come from the Markdown files, not a live Luma feed. Luma handles subscriptions and registration.

- **Hide an event** (cancelled, not ready yet): `draft: true`. It disappears from every page, the palette and the calendar files.
- **No upcoming event?** The hero card shows a planning message. The hero's "Get event updates" button and the footer's calendar link still open the Luma calendar.
- `status:` sets the line shown on upcoming events, e.g. `Registration open` or `Speakers being confirmed`.

## Agenda

```yaml
agenda:
  - start: "18:30"
    end: "19:00"
    title: MCP and .NET 10
    subtitle: optional second line
    speakers: [andrei]       # ids from data/speakers.yaml, several allowed
    at: "1:15:02"            # where the talk starts in the recording
    abstract: >-
      A paragraph or two.
  - start: "19:00"
    end: "19:10"
    title: Break
    kind: break              # break | panel
```

`at` timestamps turn into chapter links and `[seek]` buttons that jump the embedded player.

## After the event: add the recording

```yaml
recording:
  youtube: _G2_kbdNG-c       # the id from youtube.com/watch?v=<id>
  minutes: 152
```

The event then shows up under recordings, with a player and chapters. The YouTube thumbnail is used unless you add a `thumb.jpg`. For events that weren't recorded, set `recording_note: In-person only, not recorded.` Optional `slides:` and `code:` links add buttons to the event page.

## Speakers

Add an entry to `data/speakers.yaml` and put the photo in `assets/speakers/` (square, 400px+):

```yaml
- id: andrei                 # used in agendas: speakers: [andrei]
  name: Andrei Ignat
  title: Microsoft MVP, Developer Technologies
  photo: andrei.jpg
  linkedin: https://www.linkedin.com/in/...
```

Talk counts, "since" years and per-event speaker lists are computed from the agendas. A misspelled speaker id prints a warning during the build.

## Tags

`tags: [MCP, Agents]` on an event adds the filter chips under recordings (`/?tag=mcp` links straight to a filtered view) and entries in the ⌘K palette.

## Calendar files

Every event gets an `.ics` file at `/events/<id>/index.ics`, used by the "+ .ics" buttons.

## Deploy (GitHub Pages)

`.github/workflows/hugo.yml` builds and deploys on every push to `main`, on demand, and once a day (so finished events move to the past).

One-time setup:

1. Push this folder to a GitHub repo.
2. **Settings → Pages → Source: GitHub Actions**.
3. For the custom domain, add `genaiclub.ro` under **Settings → Pages → Custom domain** and point DNS at GitHub Pages.

The workflow sets the base URL from the Pages settings, so it works on `*.github.io/<repo>/` and on the custom domain.
