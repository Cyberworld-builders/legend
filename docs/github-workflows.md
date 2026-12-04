# GitHub Workflows

Active and inactive GitHub Actions in this repository.

## Test Suite (active)

**File:** `.github/workflows/test.yml`

Triggers on push and pull request to `main` and `develop`.

Steps:

1. Node.js from `.nvmrc` (20.x)
2. `npm ci`
3. `npm run lint`
4. `npm run test:ci` (build layout checks + `lib/posts.ts` frontmatter validation)
5. `npm run build`

## Publish Social Posts (inactive)

**File:** `.github/workflows/publish-social.yml`

The PR-merge trigger is commented out; only `workflow_dispatch` is enabled. Social posting after blog merges is manual for now.

## Removed / historical

- `seo-maintenance.yml`, `process-transcripts.yml`, and similar pipelines are gone.
- Blog index generation (`generate-post-index`, `npm run seo`) is not used; posts are MDX only.

For publishing, see [blog-post-publishing.md](./blog-post-publishing.md).