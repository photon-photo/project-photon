# Project Photon

A `Void0` monorepo.
- `Vite+` powered
- Monorepo structure with multiple packages
- Uses `Vite+` for build and development tooling
- `Photon Camera` uses `React Native`


## Development

- [ ] Ensure `Vite+` CLI is installed both locally (as a dev dependency) and globally.
- [ ] Set up `Oxc` environment for linting and formatting.
- [ ] Ensure `React Native` CLI is installed globally.
- [ ] Ensure `Node.js` is installed globally.
- [ ] Ensure the monorepo structure is correctly set up.
- [ ] Ensure all project-specific configurations are correctly set up.
- [ ] Ensure all necessary dependencies are installed and up to date.
- [ ] Check scripts are correctly set up and ready:
    - [ ] Check `root` scripts:
        - [ ] "ready": "vp check && vp run -r test && vp run -r build",
        - [ ] "dev": "vp run photon-web-gallery#dev",
        - [ ] "lint": "TODO",
        - [ ] "format": "TODO",
        - [ ] "test": "TODO",
        - [ ] "build": "TODO",
        - [ ] "version": "TODO"
    - [ ] Check `cloudflare-image` scripts:
        - [ ] "build": "vp pack",
        - [ ] "dev": "vp pack --watch",
        - [ ] "test": "vp test",
        - [ ] "check": "vp check",
        - [ ] "prepublishOnly": "vp run build"
    - [ ] Check `google-auth/` scripts:
        - [ ] "build": "vp pack",
        - [ ] "dev": "vp pack --watch",
        - [ ] "test": "vp test",
        - [ ] "check": "vp check",
        - [ ] "prepublishOnly": "vp run build"
    - [ ] Check `photon-web-gallery/`
        - [ ] "dev": "vp dev",
        - [ ] "build": "tsc && vp build",
        - [ ] "preview": "vp preview"
        - [ ] "test": "vp test"
        - [ ] "check": "vp check"
        - [ ] "prepublishOnly": "vp run build"
    - [ ] Check `photon-camera/` scripts:
        - [ ] TODO
        - [ ] TODO
        - [ ] TODO
        - [ ] TODO
        - [ ] TODO
    - [ ] Check all README.md files for accuracy and completeness.
        - [ ] Apps should link to the root README.md file.
        - [ ] Packages should link to the repos that depend on them in their respective README.md files.
        - [ ] Tools should link to the root README.md file.
    - [ ] Verify all builds complete successfully.
    - [ ] Run all tests to ensure they pass successfully.
    - [ ] Verify no secrets are committed to the repository.
    - [ ] Ensure all environment variables are correctly configured.
    - [ ] Every repo needs to have a `GNU Public License v3.0` file.