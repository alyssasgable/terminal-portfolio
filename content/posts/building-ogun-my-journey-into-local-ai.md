---
title: 'Building OGUN: My Journey Into Local AI'
date: 2026-12-03
category: Automation
status: IN PROGRESS
excerpt: Building a locally hosted AI assistant using open-weight language models, Ollama, Python, and Obsidian. Exploring a more private, self-hosted, and intentional approach to artificial intelligence.
tools:
  - Ollama
  - Qwen 3.5 4B
  - Python
  - PySide6
  - Obsidian
  - Proxmox
links:
  - label: Ollama
    url: https://ollama.com/
  - label: Qwen
    url: https://github.com/QwenLM
  - label: Can I Run AI?
    url: https://canirun.ai/
  - label: Guide to Running AI Models Locally by Payam Hoseini
    url: https://dev.to/payamhn/complete-guide-to-run-ai-models-locally-even-on-mid-tier-laptop-212p
cover_image: /images/journal/IMG_8734.jpeg
video_url: ''
---

Howdy all!

I've been experimenting with local AI and building my own assistant, OGUN. As someone working in software development and studying IT Product Management, I've become increasingly interested in how AI is being developed and how we can use it responsibly.

One thing I've taken away from my master's research is that AI should enhance what people can do, not just automate jobs or replace human involvement.

That idea, along with some of my concerns about the commercial AI industry, is what pushed me to start building something of my own.

### Why I'm interested in local AI

I have reservations about the current AI ecosystem, particularly the concentration of power among a handful of companies, how personal and copyrighted information is used, and the environmental costs of running increasingly massive AI models.

Reading _Empire of AI_ by investigative journalist **Karen Hao** gave me another perspective on these concerns. I also think about the work of **Timnit Gebru**, particularly her paper _On the Dangers of Stochastic Parrots_, co-authored with Emily M. Bender, Angelina McMillan-Major, and Shmargaret Shmitchell. The paper challenges the industry's push to build increasingly large language models without fully accounting for their environmental and financial costs, the limitations of their training data, or the potential harms they can cause.

Together, these perspectives have shaped how I think about AI. I don't believe progress should be measured only by how large a model is or how much work it can automate. I think we should also ask who benefits, who bears the costs, what information went into building it, and whether the technology actually serves the people using it.

### A different approach to participating in AI

I don't necessarily want to reject artificial intelligence. I want to understand it, experiment with it, and explore how it can be used responsibly.

Building OGUN has given me an opportunity to approach AI from the infrastructure and software development side rather than simply being a consumer of commercial AI products.

I can learn how models work, build integrations, experiment with knowledge retrieval, and develop automation around systems I already operate.

I can also make decisions about what information the assistant can access and what actions it is permitted to perform.

That level of control is important to me.

I realize that local AI isn't a complete solution to the ethical challenges facing the industry. However, I think it offers an alternative worth exploring.

Technology should give people more control over their information and their tools, not necessarily make them more dependent on centralized systems.

That's the philosophy I want to explore through OGUN.

I'm interested in building AI that is useful, accessible, understandable, and operates within an environment I control.

And perhaps more importantly, I want to understand the consequences of the technology I'm building rather than overlooking them in the pursuit of what's technically possible.

### Building a local AI assistant

OGUN is my attempt at creating a personal AI assistant that operates within my own environment.

I'm running EndeavourOS Linux on my HP ProBook and using Ollama to manage locally hosted language models.

I've been experimenting with smaller models, including Qwen 3.5 4B and Qwen 2.5 Coder 3B.

These models allow me to experiment with conversational AI, programming assistance, and local automation without relying on a cloud-based AI service for every interaction.

The goal isn't necessarily to recreate the largest commercial AI systems. It's to build something useful with the resources I already have and understand how the different components work together.

### Giving AI access to my own knowledge

One of the first things I wanted OGUN to do was work with my personal knowledge base.

I already use Obsidian to document projects, save technical notes, record troubleshooting steps, and organize information. Rather than creating another disconnected knowledge system, I wanted OGUN to work alongside it.

I connected OGUN to my Obsidian vault, which serves as the single source of truth for my personal knowledge.

This gives the assistant the ability to search existing Markdown notes and retrieve relevant information to provide context when responding.

I'm also developing a knowledge-capture workflow that allows OGUN to identify useful information from conversations and prepare documentation for my vault.

The idea is simple:

- Search existing notes when additional context is needed.
- Identify useful information worth preserving.
- Prepare new documentation or updates.
- Allow me to review and approve changes before they're written.
- Keep newly created notes private by default.

I don't want an AI assistant silently rewriting my documentation or making decisions about what information should be preserved. I want it to help me manage my knowledge while keeping me in control.

### Connecting AI to my infrastructure

Another direction I'm exploring is connecting OGUN to my home lab.

I already maintain a Proxmox environment where I host several services and applications. Eventually, I want OGUN to be able to inspect that infrastructure, retrieve information about virtual machines and containers, and help me understand what's happening across my systems.

The intention is to start with read-only access.

I want to be able to ask questions about my infrastructure without immediately giving an AI system permission to modify or restart services.

This is an important distinction for me. Automation should make systems easier to manage, but it shouldn't remove the safeguards that protect them.

### Integrating AI into my desktop

I also want OGUN to feel like part of my everyday computing environment rather than another application I have to remember to open.

My Linux desktop uses Sway and Eww for its custom interface. I'm building a larger environment called THE SYSTEM, which acts as a personal productivity and infrastructure dashboard.

Eventually, I want this environment to connect my AI assistant, knowledge base, home lab, and everyday workflows.

Instead of switching between multiple applications to find information, I want to interact with a system that understands how these different pieces relate to one another.

### What I'm learning

Building OGUN has become an opportunity to explore several areas of software development and infrastructure:

- Running and managing local language models.
- Integrating AI models into Python applications.
- Building desktop applications with PySide6.
- Retrieving relevant information from Markdown documents.
- Connecting AI to existing applications and services.
- Designing human-approved automation workflows.
- Exploring secure integrations with self-hosted infrastructure.
- Building custom Linux desktop environments.

More importantly, I'm learning that building an AI assistant isn't just about choosing a model and giving it a prompt.

It's about designing the systems around that model: where information comes from, how it is stored, what the assistant is allowed to do, and how a person remains in control.

### What's next?

OGUN is an ongoing project, and I have a lot more I want to build.

My next goals include improving its knowledge-capture capabilities, developing the interactive knowledge graph within THE SYSTEM, and connecting it to my Proxmox infrastructure.

Eventually, I'd like OGUN to become a central interface for managing information, understanding my infrastructure, documenting projects, and automating repetitive tasks.

I'm not trying to build another commercial AI chatbot.

I'm trying to build something that belongs to me, runs within my own environment, and reflects how I believe technology should be used.

For me, that's what makes local AI interesting: the opportunity to participate in the development of this technology without having to give up control of the systems and information that make it useful.
