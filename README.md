# Ubuntu No User

**A different way to use a computer.**

Ubuntu No User is an experimental operating system developed by the [Open Computing Foundation](https://github.com/The-Open-Computing-Foundation).

Built on Ubuntu Linux, the project explores a simple idea: what if you did not have to operate your computer yourself?

Instead of navigating applications, clicking buttons and managing windows, you simply tell your computer what you want to accomplish. An AI assistant, powered by Qwen, takes care of the rest.

Your computer becomes the interface. AI becomes the operator.

## The Concept

Ubuntu No User retains the familiar graphical Ubuntu desktop while introducing a fundamentally different interaction model.

A persistent prompt replaces the traditional desktop dock, allowing users to communicate directly with their computer.

Behind the interface, Qwen interprets instructions and operates the system through a dedicated computer-use engine. A distinctive on-screen cursor makes its actions visible, allowing users to follow along as applications open, files are managed and tasks are completed.

The long-term vision is to make the entire computer accessible through natural language, without requiring conventional mouse and keyboard interaction.

The graphical desktop remains fully visible and functional as the environment in which the AI operates. Rather than replacing the desktop with a command-line interface, Ubuntu No User makes the graphical operating system itself the primary interface.

An authenticated owner recovery session is also part of the intended architecture.

## The Current Preview

The AMD64 live preview is based on **Ubuntu Desktop 26.04.1 LTS** and includes:

- The ordinary graphical Ubuntu desktop and applications.
- A persistent prompt positioned at the bottom of the screen.
- A bundled Qwen3-0.6B model running locally.
- Basic application operations, including opening Files, Settings, Calculator and Text Editor.
- An animated on-screen pointer indicator.
- Operation status and recent activity.
- A Stop control to cancel work in progress.
- The upstream Ubuntu installer.

The current preview retains normal physical input. It is an early development implementation rather than the complete intended interaction model.

Screen understanding, direct application control and authenticated owner recovery remain tracked development requirements.

See [REQUIREMENTS.md](REQUIREMENTS.md) for implementation status and outstanding capabilities.

### Starting the Preview

1. Boot the Ubuntu No User preview ISO.
2. Select **Try Ubuntu No User (live preview)**.
3. If the Ubuntu welcome screen presents the option, select **Try Ubuntu**.
4. The custom desktop will start.

Preview changes are session-local and are not intended to persist between live sessions.

## Built Around Ubuntu

Ubuntu No User builds upon existing open-source technology rather than creating an entirely new operating system from scratch.

The current live preview uses Ubuntu Desktop 26.04.1 LTS, retaining its underlying Linux architecture, GNOME desktop environment and graphical applications.

The project intends to build upon the Ubuntu ecosystem while introducing an integrated AI-operated desktop experience.

## Powered by Qwen

Qwen serves as the central AI system, responsible for understanding instructions and coordinating computer operations.

The current preview includes a locally running **Qwen3-0.6B** model.

Local inference is a key objective, with an emphasis on:

- Privacy and independence.
- Reduced reliance on external services.
- The ability to operate without a permanent internet connection.
- Direct integration between the AI and the graphical desktop.

Further model selection, evaluation and qualification are documented in the project's Qwen integration and model evaluation references.

## Architecture and Development

Ubuntu No User is being developed as a complete, bootable Linux distribution with an integrated AI-operated desktop.

Its architecture encompasses the operating system, desktop session, AI model, screen observation, computer input and recovery mechanisms.

The project is under active development. Not all elements of the intended architecture are implemented in the current preview.

The ISO and model weights are maintained on the designated external workspace.

For instructions on reproducing the current preview and running its checks, see the [Preview Build Guide](docs/PREVIEW-BUILD.md).

## Project Documentation

The following documentation provides further information about the project:

| Document | Description |
|---|---|
| [REQUIREMENTS.md](REQUIREMENTS.md) | Functional requirements and implementation status |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Boot, session, observation and input architecture |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Build, testing and workspace conventions |
| [docs/PREVIEW-BUILD.md](docs/PREVIEW-BUILD.md) | Preview reproduction and verification |
| [docs/QWEN.md](docs/QWEN.md) | Qwen integration |
| [docs/MODEL-EVALUATION.md](docs/MODEL-EVALUATION.md) | Model selection and evaluation |
| [ROADMAP.md](ROADMAP.md) | Project roadmap |
| [TASKS.md](TASKS.md) | Development backlog |
| [DECISIONS.md](DECISIONS.md) | Project decisions |
| [SECURITY.md](SECURITY.md) | Security documentation |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |
| [AGENTS.md](AGENTS.md) | Instructions for development agents |

## Project Information

**Organisation:** [Open Computing Foundation](https://github.com/The-Open-Computing-Foundation)

**Repository:** [Ubuntu-No-User](https://github.com/The-Open-Computing-Foundation/Ubuntu-No-User)

**Operating system:** Ubuntu Desktop 26.04.1 LTS (current preview)

**Architecture:** AMD64

**Desktop environment:** GNOME

**AI model:** Qwen3-0.6B (current preview)

**Inference:** Local

**Project status:** Experimental development

## Licensing

Ubuntu No User incorporates independently licensed open-source software and AI components.

Original project code and third-party components are distributed under their respective licences. Refer to the repository's licensing documentation for further information.

## Vision

Ubuntu No User explores a different relationship between people and computers.

Rather than requiring people to learn how to operate increasingly complex software, the computer should understand what people want to accomplish and carry out those instructions transparently.

An operating system where you describe what you want, and the computer does it.
