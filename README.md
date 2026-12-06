# Ubuntu No User

Ubuntu No User is a development project for an AI-operated Ubuntu Desktop. The
owner types a request in a persistent prompt and watches Qwen use applications
through a visible graphical cursor. The long-term design retains the ordinary
Ubuntu desktop and an authenticated owner recovery session.

The AMD64 live preview runs Ubuntu Desktop 26.04.1 LTS with its ordinary
graphical applications and bottom screen prompt. A bundled Qwen3-0.6B model runs
locally and can open Files, Settings, Calculator or Text Editor. The prompt shows
operation status, an animated pointer indicator, and recent activity. Stop
cancels work in progress. The preview keeps normal physical input and uses the
upstream installer. Screen understanding, direct control of applications and
authenticated recovery are tracked in [REQUIREMENTS.md](REQUIREMENTS.md).

To start the custom desktop, boot the preview ISO and select **Try Ubuntu No
User (live preview)**. Choose **Try Ubuntu** if the Ubuntu welcome screen
presents that choice. Preview changes are session-local.

The ISO and model weights are kept on the designated external workspace. See
[the preview build guide](docs/PREVIEW-BUILD.md) for reproduction and checks.

## Project references

- [Architecture](ARCHITECTURE.md) for the boot, session, observation and input design.
- [Development](DEVELOPMENT.md) for build, test and workspace conventions.
- [Qwen integration](docs/QWEN.md) and [model evaluation](docs/MODEL-EVALUATION.md)
  for model selection and qualification.
- [Roadmap](ROADMAP.md), [backlog](TASKS.md), [decisions](DECISIONS.md) and
  [security](SECURITY.md) for delivery and release gates.
- [Contribution guide](CONTRIBUTING.md) and [agent instructions](AGENTS.md) for
  project collaboration.
