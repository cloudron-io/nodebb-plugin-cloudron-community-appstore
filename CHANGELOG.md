# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-12-07

### Added

- `POST /api/community-appstore/lookup`: the Community Appstore sends maintainer emails with the shared API secret and gets back the matching forum users. Only confirmed emails match, banned users are left out, and profile links follow the same visibility and reputation rules as the profile page.
- "Community Appstore apps" widget that lists the profile owner's apps. Place it in a profile about-me area. With Harmony the "Community Apps" section is shown below the profile stats.
- ACP page for the appstore URL and the API secret.
