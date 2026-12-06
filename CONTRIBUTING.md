# Contributing

Create or claim a task with its requirement, priority and dependencies.
Keep `main` for reviewed source and use `develop` for integration. Begin
agent work from the agreed base commit and assign each task a unique branch and
separate worktree.

```sh
git worktree add -b agent/codex/IMG-01 ../ubuntu-no-user-codex-IMG-01 develop
```

Include the change, impact, test evidence and residual risk in the pull request.
For an image change, include the upstream digest, overlay revision, output digest,
VM firmware and test outcome. Link a repository issue or UNO task. Ask for review
when modifying the boot path, security policy or project release workflow.
Record review findings and decisions where the other agents can read them.

Keep the ISO, cached tools, models, personal environment settings, VM disks and
credentials in the external workspace. Remove personal data from logs and
screenshots before attaching them. Review upstream licences and attribution before
copying external assets. Follow the distribution decision in
[DECISIONS.md](DECISIONS.md) before publishing built media.
