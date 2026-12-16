## 1. The repository

- [x] 1.1 Declare GitHub as the only publication peer in `.ethos/release.toml`, remove the GitLab runner, supply
      check, variables and projection from `.config/ci/` and the projection policy, and remove `.gitlab-ci.yml`
      as an admitted patch, since the projection no longer emits it. Done when `ethos lane project --check` passes and
      `git grep -i gitlab` finds no peer, runner or pipeline of this repository.
- [x] 1.2 Say in `CONTRIBUTING.md` that `ethos publish` sends the accepted head to GitHub, and record the bullet
      [proposal.md](proposal.md) states under `Unreleased` in `CHANGELOG.md`; verify `npm run check` passes.
