# Project Photon Documentation

For Agents, Contributors, and Developers working on Project Photon, this documentation provides essential information on the project structure, development setup, and guidelines for contributing.

## Table of Contents
- [Overview](#overview)
- [Project Structure](#project-structure)
- [Development Setup](#development-setup)
- [Deployment](Deployment.md)
- [Contributing](#contributing)
- [License](#license)

## Overview

Project Photon is a monorepo that leverages `Vite+` for build and development tooling. It includes multiple packages and applications, such as the `Photon Camera` which uses `React Native`. Our users are creators who generate and manage visual content, and Project Photon provides them with the tools and infrastructure to prove thier work was made 'by human hands' in a verifiable and transparent manner. There has been much interest lately in ensuring the authenticity and provenance of digital content, and Project Photon addresses this need effectively. 

> [!note]
> We are not against the use of artificial intelligence, in fact we use it every day to make our lives better. The market demands Human made art, and since the customer is always right, that's what we give them. 🤷‍♂️

## Project Structure

```text
Project Photon
├── apps/
│   └── photon-camera/
│   └── photon-web-gallery/
├── packages/
│   └── photon-shared/
│   └── cloudflare-images/
│   └── google-auth/
├── tools/
└── docs/
```

The project is organized as a monorepo with multiple packages and applications. The main components include:
- `apps/` contains the main applications, such as the 
    - `Photon Camera`.
    - `Photon Web Gallery` is a web-based application for browsing and managing photos within the Project Photon ecosystem. It features an innovative gallery grid that users can zoom in out and navigate efficiently. It is responsible for providing public users with proof the works of art our users create are **Human** made. It offers a seamless and interactive photo management experience.
- `packages/` contains reusable packages and libraries used across the monorepo.
- `tools/` contains development tools and scripts for managing the monorepo.
- `docs/` contains documentation for the project, including this README and other related resources.`   

## Development Setup

To set up the development environment for Project Photon, follow these steps:

- Ensure `Vite+` CLI is installed both locally (as a dev dependency) and globally.
- Set up `Oxc` environment for linting and formatting.
- Ensure `React Native` CLI is installed globally.
- Ensure `Node.js` is installed globally.
- Ensure the monorepo structure is correctly set up.
- Ensure all project-specific configurations are correctly set up.
- Ensure all necessary dependencies are installed and up to date.
- Verify that all scripts in the monorepo are correctly set up and functional.
- Check that all README.md files are accurate and complete.
- Run all builds to ensure they complete successfully.
- Run all tests to ensure they pass successfully.
- Verify that no secrets are committed to the repository.
- Ensure all environment variables are correctly configured.
- Verify that the `GNU Public License v3.0` file is present in every repository within the monorepo.

## Resources 

- [Project Photon GitHub Repository](https://github.com/your-username/project-photon)
- [Oxc Linting setup](https://oxc.rs/docs/guide/usage/linter/editors.md)
- [Oxc Formatting setup](https://oxc.rs/docs/guide/usage/formatter/editors.md)
- [Void0](https://void.cloud/) 
- [Using Void with Coding Agents](https://void.cloud/integrations/agents.md)
    - [node_modules/void0/guide/quickstart.md](node_modules/void0/guide/quickstart.md)
    - [node_modules/void0/reference/cli.md](node_modules/void0/reference/cli.md)
- [android_architecture.md](android_architecture.md)
- [TODO.md](TODO.md)

## License

Project Photon is licensed under the `GNU Public License v3.0`. See the `LICENSE` file in the root of the repository for more details.

## Contributing

To contribute to Project Photon, fork the repo and follow the the [Development Setup](#development-setup) instructions to ensure your environment is correctly configured.

After setting up your development environment, follow these steps:

- Create a new branch for your feature or bug fix.
- Make your changes in the appropriate files.
- Ensure all tests pass and the project builds successfully.
- Commit your changes with clear and descriptive messages.
- Push your branch to your forked repository.
- Open a pull request against the main repository, providing a detailed description of your changes.
- Address any feedback from the maintainers and make necessary updates to your pull request.
- Once approved, your changes will be merged into the main repository.
