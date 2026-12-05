# TODO
- [ ] configure email
	- [x] receive
	- [ ] send
	- [ ] smtp
- [ ] configure authentication
	- [ ] Google Auth 
        - [ ] google-services.json is missing the api key, get it from void environment
	- [ ] X.com Auth
	- [ ] Meta Auth
	- [ ] GitHub Auth
	- [ ] Email Auth
- [ ] configure Oxc fmt
	- [ ] install
	- [ ] setup
    - [ ] npm package scripts are missing
	- [x] lint
	- [ ] format

## Errors and Warnings

### Node.js vv26.14.0 is not installed. Install now? [y/N]: n

```powershell
PS C:\Users\greeffer\Projects\project-photon> node -v
Node.js vv26.14.0 is not installed. Install now? [y/N]: n
operation cancelled
```
solution:`. "$env:APPDATA\vite-plus\env.ps1"`

```powershell
PS C:\Users\greeffer\Projects\project-photon> . "$env:APPDATA\vite-plus\env.ps1"
PS C:\Users\greeffer\Projects\project-photon> node -v                           
v26.14.0
```

```pwsh
PS C:\Users\greeffer\Projects\project-photon> vpx void init                     

● Existing project detected. Configuring Void.
◇ Choose a database setup for this project:
  D1 (SQLite)

◇ Create AGENTS.md with Void instructions?
  Yes

◇ Scaffold demo code? (migration + API route + frontend fetch)
  Yes

╭─Type Safety Demo───────────────────────────────────────────────────────╮
│                                                                        │
│  SQL migration → DB types → Route handler → Route types → Typed fetch  │
│                                                                        │
│  Run `vp dev` and open src/demo.ts to see the types in action.         │
│  Try changing the migration or handler — types update automatically.   │
│                                                                        │
╰────────────────────────────────────────────────────────────────────────╯
```


```powershell
◇ Where should this project deploy?
  Cloudflare

┌ Error
│ `@napi-rs/keyring` is required for OS keyring storage on Windows but is not
│ installed.
│
│ Run `cf auth login --use-keyring` interactively to install it automatically,
│ or install it globally for CI:
│
│   npm install -g @napi-rs/keyring@1.3.0
│
│ Or disable keyring storage: `cf auth login --no-use-keyring`.
└▲ Cloudflare browser sign-in did not complete. Run `void cloudflare login` to try again.
╭─Cloudflare deployment────────────────────────────────────────────────────────────────╮
│                                                                                      │
│  Run `void connect --platform cloudflare` when you want to finish Cloudflare setup.  │
│                                                                                      │
╰──────────────────────────────────────────────────────────────────────────────────────╯
```

### GitHub Actions Cloudflare deploy

TODO: 
- [ ] Add instructions for setting up GitHub Actions to deploy the project to Cloudflare.
- [ ]  Add a scoped CLOUDFLARE_API_TOKEN repository secret; PostgreSQL/MySQL apps also need DATABASE_URL. DATABASE_URL.
- [ ] Configure the repository secrets in GitHub for the deployment.
```powershell
◇ Create .github/workflows/void-deploy.yml to deploy on pushes to main?
  Yes

╭─GitHub Actions Cloudflare deploy───────────────────────────────────────────────────────────╮
│                                                                                            │
│  Pushes to main will deploy through the same readiness-gated Cloudflare path.              │
│  Add a scoped CLOUDFLARE_API_TOKEN repository secret; PostgreSQL/MySQL apps also need      │
│  DATABASE_URL.                                                                             │
│  Keep cloudflare.account_id in void.config.ts.                                             │
│                                                                                            │
╰────────────────────────────────────────────────────────────────────────────────────────────╯
```


```powershell
◒ Installing dependencies with vp (0s)(node:25656) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
```


```powershell
✓ Configured Void
  + AGENTS.md
  + db/schema.ts
  + routes/api/posts.ts
  + src/demo.ts
  + .github/workflows/void-deploy.yml
  ~ pnpm-workspace.yaml  approved builds
  ~ package.json         added void and vite
  ~ vite.config.ts       added voidPlugin()
  ~ tsconfig.json        extends .void/tsconfig.json, added void/env to types
  ~ .gitignore           added Void defaults
✓ Linked Void skills for Amp and GitHub Copilot
✓ Installed dependencies in 85s
✓ Generated the initial database migration

✓ Project initialized. Run `vp dev` to start developing.

Done in 2m 34.9s using pnpm v12.26.0
```


```powershell
PS C:\Users\greeffer\Projects\project-photon> vp dev                
VITE+ - The Unified Toolchain for the Web

note: You are running `vp dev` as a Vite+ built-in command. If you meant to run the dev npm script, use `vpr dev` instead.
Selected package: cloudflare-images (packages/cloudflare-images)
Tip: run this directly with `vp -C packages/cloudflare-images dev`
```


```powershell
  VITE+ v1.7.0  ready in 238 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
h

  Shortcuts
  press r + enter to restart the server
  press u + enter to show server url
  press o + enter to open in browser
  press c + enter to clear console
  press q + enter to quit
q
PS C:\Users\greeffer\Projects\project-photon> 
```