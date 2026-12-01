/*
 * GenAIClub.ro — site content.
 *
 * Event objects mirror the shape of Luma's event API (api_id, name, start_at,
 * end_at, timezone, url, location_type, geo_address_info, guest_count) and are
 * enriched with community-owned data (agenda, recording, tags, art).
 * In production this file would be generated at build time from
 * https://api.lu.ma/calendar/get-items?calendar_api_id=cal-9QRCoQ4ZfVBrtwE
 * (Luma's API does not allow browser/CORS requests), then merged with the
 * agenda/recording metadata kept in the repo.
 *
 * Entries with `placeholder: true` are illustrative upcoming events.
 */
window.GENAI = {
  calendar: {
    api_id: "cal-9QRCoQ4ZfVBrtwE",
    name: "GenAIClub.ro",
    url: "https://luma.com/genaiclub-ro",
    embed_url: "https://lu.ma/embed/calendar/cal-9QRCoQ4ZfVBrtwE/events",
  },

  links: {
    luma: "https://luma.com/genaiclub-ro",
    youtube: "https://www.youtube.com/@GenAIClub",
    linkedin: "https://www.linkedin.com/company/genai-club-ro",
  },

  about: {
    short:
      "A community for AI enthusiasts with a focus on Generative AI in general and Large Language Models in particular.",
    long:
      "Our community is centered around providing practical learning experiences through a range of events, including interactive sessions and workshops that delve into key topics. These encompass prompt engineering, AI orchestration, the ethics of responsible AI, emerging programming paradigms, and much more.",
    short_ro:
      "O comunitate pentru pasionații de AI, cu accent pe inteligența artificială generativă și, în special, pe modelele mari de limbaj.",
    long_ro:
      "Ne concentrăm pe învățare practică, prin sesiuni interactive și workshop-uri despre teme-cheie: prompt engineering, orchestrarea AI, etica AI-ului responsabil, noile paradigme de programare și multe altele.",
    topics: [
      "Prompt engineering",
      "AI orchestration",
      "Agents",
      "Model Context Protocol",
      "Copilots",
      "Responsible AI",
      "AI-assisted development",
      "New programming paradigms",
    ],
  },

  speakers: {
    vlad: {
      name: "Vlad Iliescu",
      title: "Microsoft MVP, Azure AI Foundry",
      photo: "assets/speakers/vlad.jpg",
      linkedin: "https://www.linkedin.com/in/vladiliescu",
      github: "https://github.com/vladiliescu",
      host: true,
    },
    mihaela: {
      name: "Mihaela Ghidersa-Pintilei",
      short: "Mihaela Ghidersa",
      title: "Microsoft MVP, Web Development & .NET",
      photo: "assets/speakers/mihaela.jpg",
      linkedin: "https://www.linkedin.com/in/ghidersam/",
    },
    daniel: {
      name: "Daniel Costea",
      title: "Microsoft MVP, Azure AI Foundry & .NET",
      photo: "assets/speakers/daniel.jpg",
      linkedin: "https://www.linkedin.com/in/danielcostea/",
    },
    andrei: {
      name: "Andrei Ignat",
      title: "Microsoft MVP, .NET & Web Development",
      photo: "assets/speakers/andrei.jpg",
      linkedin: "https://www.linkedin.com/in/ignatandrei/",
    },
    andre: {
      name: "André Melancia",
      title: "Guest speaker · Copilot Studio",
      photo: "assets/speakers/andre.jpg",
    },
    luis: {
      name: "Luis Beltrán",
      title: "Guest speaker · Azure AI Studio",
      photo: "assets/speakers/luis.jpg",
    },
    marcin: {
      name: "Marcin Gąstoł",
      title: "Guest speaker · GitHub Copilot",
      photo: "assets/speakers/marcin.jpg",
    },
  },

  events: [
    {
      id: "springai-2024",
      name: "SpringAI",
      edition: "Spring '24",
      season: "spring",
      start_at: "2024-03-26T16:00:00.000Z",
      end_at: "2024-03-26T19:00:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "online",
      venue: { name: "YouTube Live" },
      url: null,
      guest_count: null,
      art: "assets/img/art-folk-woman.jpg",
      cover: "assets/img/cover-springai-panel.jpg",
      kicker: "Where it all started",
      summary:
        "Our very first meetup: a crash course in prompt engineering, a deep dive into Semantic Kernel agents, and a panel of Microsoft MVPs on how they actually use AI day to day.",
      tags: ["Prompt engineering", "Semantic Kernel", "Agents", "Panel"],
      recording: { youtube: "520n3lwVwLY", minutes: 181 },
      agenda: [
        {
          title: "Prompt Engineering: 0 to 100 Real Quick",
          speakers: ["vlad"],
          abstract:
            "How language models really work (n tokens in, one token out), then how to steer them: zero- and few-shot prompting, system prompts, grounding, function calling, and when you do (and don't) need fine-tuning.",
        },
        {
          title: "Deep dive into Microsoft Semantic Kernel Agents powered by AI Assistants",
          speakers: ["daniel"],
        },
        {
          title: "Day to Day AI Panel: Insights from MVPs",
          speakers: ["vlad", "daniel"],
          note: "with fellow Microsoft MVPs",
          kind: "panel",
        },
      ],
    },
    {
      id: "winter-ai-2024",
      name: "Winter AI",
      edition: "Winter '24",
      season: "winter",
      start_at: "2024-12-10T15:30:00.000Z",
      end_at: "2024-12-10T19:30:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "online",
      venue: { name: "YouTube Live" },
      url: null,
      guest_count: null,
      art: "assets/img/art-snowman.jpg",
      cover: "assets/img/cover-winter-ai-2024.jpg",
      kicker: "Copilots & AI on Microsoft Azure",
      summary:
        "A special evening on the latest in Copilots and AI on Microsoft Azure. Five speakers, from low-code Copilot Studio to full-code Semantic Kernel, Azure AI Studio and GitHub Copilot.",
      tags: ["Copilots", "Copilot Studio", "Semantic Kernel", "Azure AI Studio", "GitHub Copilot"],
      recording: { youtube: "0O5G96TUyyU", minutes: 226 },
      agenda: [
        { title: "Build your own Copilot using Teams AI Library and .NET", speakers: ["mihaela"] },
        { title: "Crash course into Copilot Studio", speakers: ["andre"] },
        { title: "Building a full-code Copilot with Microsoft Semantic Kernel", speakers: ["daniel"] },
        {
          title: "A tour of Azure AI Studio: development, security, and scaling of your AI apps",
          speakers: ["luis"],
        },
        { title: "GitHub Copilot adventures", speakers: ["marcin"] },
      ],
    },
    {
      id: "spring-2025",
      name: "Spring '25 Edition",
      edition: "Spring '25",
      season: "spring",
      start_at: "2025-03-26T16:00:00.000Z",
      end_at: "2025-03-26T18:00:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "online",
      venue: { name: "YouTube Live" },
      url: null,
      guest_count: null,
      art: "assets/img/art-robot-flower.jpg",
      cover: "assets/img/art-spring-lotus.jpg",
      kicker: "Agents, scripting & the hype",
      summary:
        "What AI agents are and when not to build one, an introduction to generative AI scripting, and an honest look at AI tools in everyday software development.",
      tags: ["Agents", "GenAI scripting", "Developer tools"],
      recording: { youtube: "ApVy4yJ8lxs", minutes: 153 },
      agenda: [
        { start: "18:00", end: "18:30", title: "Intro", kind: "break", t: 1717 },
        {
          start: "18:30",
          end: "19:00",
          title: "Agents, Agents, Agents! What AI agents are, and when (not) to build one",
          speakers: ["vlad"],
          t: 3517,
          abstract:
            "The basics of AI-driven software agents: what they do, where they fit, and how they can occasionally create more headaches than they fix. We compare straightforward coding approaches with LLM-assisted options and discuss reliability, open-source implications, and the security angle (who would you trust to click and execute commands on your system?).",
        },
        {
          start: "19:00",
          end: "19:30",
          title: "Introduction to Generative AI Scripting",
          speakers: ["andrei"],
          t: 5317,
        },
        {
          start: "19:30",
          end: "20:00",
          title: "AI Tools in Software Development: Navigating hype and practical realities",
          speakers: ["mihaela"],
          t: 7117,
        },
      ],
    },
    {
      id: "zero-to-one-2025",
      api_id: "evt-fsJXrRLy7CbkQMg",
      name: "From Zero to One: Using AI to define and develop MVPs",
      short_name: "From Zero to One",
      edition: "Summer '25",
      season: "summer",
      start_at: "2025-08-06T14:30:00.000Z",
      end_at: "2025-08-06T17:00:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "offline",
      venue: {
        name: "IDEATIC SPACE",
        address: "Bulevardul Chimiei 2, Iași 700415",
        city: "Iași",
        map: "https://maps.google.com/?q=IDEATIC+SPACE+Bulevardul+Chimiei+2+Iasi",
      },
      url: "https://luma.com/84pjxz0j",
      guest_count: 26,
      art: "assets/img/art-zero-to-one.jpg",
      cover: "assets/img/poster-zero-to-one.jpg",
      kicker: "In person, in Iași",
      summary:
        "An unedited evening of AI-assisted development: using AI to design and define a product, then guided agents to build a minimal viable version of it, live. There will be blunders.",
      tags: ["AI-assisted development", "Agents", "Product"],
      recording: null,
      recording_note: "In-person only, not recorded.",
      agenda: [
        { start: "17:30", end: "18:00", title: "Welcome & networking", kind: "break" },
        { start: "18:00", end: "18:15", title: "Intro", kind: "break" },
        { start: "18:15", end: "18:45", title: "Designing an MVP with AI", speakers: ["mihaela"] },
        { start: "18:45", end: "19:30", title: "Implementing an MVP with AI", speakers: ["vlad"] },
        { start: "19:30", end: "20:00", title: "Group discussion", kind: "panel" },
      ],
    },
    {
      id: "mcp-winter-nights-2025",
      api_id: "evt-dTFXA73SIxwdsnq",
      name: "MCP Winter Nights",
      edition: "Winter '25",
      season: "winter",
      start_at: "2025-12-16T16:20:00.000Z",
      end_at: "2025-12-16T18:30:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "online",
      venue: { name: "YouTube Live" },
      url: "https://luma.com/9tjbylou",
      guest_count: 29,
      art: "assets/img/art-mcp-snowflake.jpg",
      cover: "assets/img/cover-mcp-winter-nights.jpg",
      kicker: "Anything and everything MCP",
      summary:
        "How MCP reshapes software integration end to end: rethinking APIs for AI consumers, building and comparing MCP-powered autonomous agents, and production-ready MCP servers in .NET 10. A practical, code-first tour.",
      tags: ["MCP", "Agents", ".NET 10", "Microsoft Agent Framework"],
      recording: { youtube: "_G2_kbdNG-c", minutes: 152 },
      agenda: [
        { start: "18:20", end: "18:30", title: "Welcome", kind: "break", t: 302 },
        {
          start: "18:30",
          end: "19:00",
          title: "MCP vs Traditional APIs",
          subtitle: "How software integration changes when AI is the consumer",
          speakers: ["mihaela"],
          t: 902,
          abstract:
            "For years we've built APIs for human developers (REST, GraphQL, gRPC), all assuming the consumer reads documentation and writes code manually. With MCP, the consumer is an AI. We explore how MCP lets agents discover, understand, and execute application capabilities dynamically, and compare traditional integrations with MCP-style capability exposure.",
        },
        {
          start: "19:00",
          end: "19:30",
          title: "MCP vs Tools for Autonomous Agents",
          speakers: ["vlad"],
          t: 2702,
          abstract:
            "What it means to implement from scratch an MCP server that connects to Microsoft Foundry, and the pros and cons of using it when building autonomous agents. Plus alternate, simpler ways of building rich agents, while building one live with Python, OpenAI, and a little library called ZipCoil.",
        },
        {
          start: "19:30",
          end: "20:00",
          title: "MCP and .NET 10",
          speakers: ["andrei"],
          t: 4502,
          abstract:
            "Designing and building an MCP server with .NET 10 from a clean solution: structuring the project, implementing practical tools and resources, then packaging, deploying, and connecting it to an AI client in a real environment.",
        },
        {
          start: "20:00",
          end: "20:30",
          title: "Microsoft Agent Framework and MCP",
          speakers: ["daniel"],
          t: 6302,
          abstract:
            "Tools are a core element of any AI agent, and in .NET almost any function can be exposed as one. MCP decouples them from application code into a dedicated service any app can consume. We convert and host tools as MCP tools and consume them using Microsoft Agent Framework.",
        },
      ],
    },
    {
      id: "winter-2026",
      placeholder: true,
      name: "Winter '26 Edition",
      edition: "Winter '26",
      season: "winter",
      start_at: "2026-12-15T16:30:00.000Z",
      end_at: "2026-12-15T19:00:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "online",
      venue: { name: "YouTube Live" },
      url: null,
      art: "assets/img/art-folk-mandala.jpg",
      cover: "assets/img/art-folk-mandala.jpg",
      kicker: "Our December tradition",
      status: "Speakers being confirmed",
      summary:
        "Our traditional December edition, streamed live. Talks and agenda are being finalised. Follow the calendar on Luma to get notified the moment registration opens.",
      tags: ["Agents", "MCP"],
      agenda: [],
    },
    {
      id: "spring-2027",
      placeholder: true,
      name: "Spring '27 Edition",
      edition: "Spring '27",
      season: "spring",
      start_at: "2027-03-24T16:00:00.000Z",
      end_at: "2027-03-24T19:00:00.000Z",
      timezone: "Europe/Bucharest",
      location_type: "hybrid",
      venue: { name: "Iași + YouTube Live", city: "Iași" },
      url: null,
      art: "assets/img/art-spring-lotus.jpg",
      cover: "assets/img/art-spring-lotus.jpg",
      kicker: "Call for speakers open",
      status: "Call for speakers open",
      summary:
        "Two years of spring editions and counting. We're looking for practitioners with something real to show: demos, war stories, and lessons learned building with GenAI.",
      tags: ["Call for speakers"],
      agenda: [],
    },
  ],
};
