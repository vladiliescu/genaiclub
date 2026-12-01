---
# New event. Create one with:  hugo new content events/<id>
# Drop an art.jpg (any size, roughly 4:3) next to this file.
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# linkTitle: ""             # optional shorter title for the pager, palette and menus
edition: "Season 'YY"       # e.g. "Winter '26"
season: winter              # spring | summer | autumn | winter (colours the timeline dot)
date: {{ now.Format "2006-01-02" }}T18:30:00   # start, Bucharest local time
ends: "21:00"               # end time, same day
draft: true                 # true = hidden from the site; set to false to publish

location: online            # online | in-person | hybrid
venue:
  name: YouTube Live
  address: ""
  city: ""
  map: ""                   # Google Maps link for in-person events

luma:
  url: ""                   # https://luma.com/xxxx (event page); empty = "notify me" goes to the calendar
  event_id: ""              # evt-... enables Luma's register pop-up
guests: 0                   # attendee count, shown on past events (0 = hidden)

kicker: ""                  # short line shown under the title
status: ""                  # badge on upcoming events, e.g. "Registration open"
tags: []

recording:                  # remove or leave empty until the video is up
  youtube: ""               # video id: youtube.com/watch?v=<id>
  minutes: 0
recording_note: ""          # e.g. "In-person only, not recorded."
slides: ""
code: ""

agenda:
  - start: "18:30"
    end: "19:00"
    title: Talk title
    subtitle: ""
    speakers: [vlad]        # ids from data/speakers.yaml
    at: ""                  # timestamp in the recording, e.g. "1:15:02"
    abstract: ""
  - start: "19:00"
    end: "19:10"
    title: Break
    kind: break             # break | panel
---

One or two sentences about the event. This text appears on the event card and in search results.
