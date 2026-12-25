# AUREN Interiors

An interactive 14-section interior design showroom built with Three.js, GSAP ScrollTrigger and Lenis. The consultation form validates locally and sends nothing. No backend or application secrets are required.

## Run locally

Use Node.js 24 LTS and npm. From the directory containing package.json run

```sh
npm ci
npm run dev
```

Open the local URL printed by the CLI. Use HTTP so the browser can load the models and textures. WebGL 2 enables the tour. A text version is available if WebGL fails.

## Cloudflare Workers Static Assets

Choose one deployment method. The project uses the local cf CLI and Cloudflare Vite plugin. The assets-only Worker is named `auren-interiors` in cloudflare.config.ts. If that name already belongs to another Worker in your account, choose an unused name in the configuration and use it in the dashboard too.

### Git-connected dashboard

1. Connect the repository in Cloudflare under **Workers & Pages → Create application → Import a repository**. Select the Workers Git integration and grant access to AUREN-Interiors.
2. Set these values before the first deployment. Replace any default deploy command.

| Setting | Value |
| --- | --- |
| Worker name | `auren-interiors` |
| Production branch | `main` if that is your release branch |
| Root | Repository root |
| Build environment variable | `NODE_VERSION` = `24` |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |

3. Leave automatic dependency installation enabled and include development dependencies. Keep non-production branch builds disabled unless you configure a separate preview workflow. Review the account and settings, then select **Save and Deploy** when ready. Subsequent pushes to the production branch can publish automatically.

Cloudflare manages Git build authorization. Keep credentials out of the repository. This workflow consumes the generated Worker Build Output directly, so no Pages output directory is required.

### Local CLI

Install dependencies with `npm ci`. Verify locally without an account or upload by running

```sh
npm run build
npm run check
```

The build produces `.cloudflare/output/v1/`. The check runs `cf deploy --prebuilt --dry-run`. Only when ready to publish, authenticate in your browser, verify the target account and deploy the checked build.

```sh
npx cf auth login
npm run deploy
```

The deploy command uses `cf deploy --prebuilt`. Repeat the build and check after any edits. Open the resulting URL, confirm the storefront loads, visit Bedroom and Consultation, and check the browser network panel for missing assets.

## Project files

Keep filenames and case under src/stream and public/ unchanged. Vite fingerprints the showroom assets. Only hashed files under assets/ receive immutable caching. Small textures embedded in Meshopt models keep every destination furnished while full-resolution maps stream by camera proximity. See [asset credits](public/CREDITS.txt), [third-party notices](public/LICENSES.txt) and [lettering notices](public/Liberation.txt). Camera and scene modules live in src/. The npm private flag prevents accidental publication to the npm registry.

## References

[Cloudflare CLI projects](https://developers.cloudflare.com/cf/projects/) · [Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Static Assets](https://developers.cloudflare.com/workers/static-assets/)
