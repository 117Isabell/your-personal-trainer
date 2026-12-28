# Spec Delta

## Purpose

Publishes the static trainer site from GitHub so visitors can open production and preview URLs, including a refreshed client route.

## ADDED Requirements

### Requirement: Production publish
A push to `main` SHALL publish the current static build to the production `workers.dev` URL. The published site MUST be the output of `npm run build`.

#### Scenario: Main becomes the public site
- **WHEN** a commit is pushed to `main`
- **THEN** the production URL serves the built home page

#### Scenario: Production uses the static build
- **WHEN** a visitor opens the production home page
- **THEN** the response is the built site and not the repository source

### Requirement: Preview publish
A branch that is not `main`, including a pull request branch, SHALL receive a preview URL. That preview MUST stay separate from the production URL.

#### Scenario: A pull request gets a preview
- **WHEN** a pull request is opened from a branch other than `main`
- **THEN** the pull request has a preview URL for that branch

#### Scenario: Preview does not replace production
- **WHEN** a visitor opens the production URL after a preview deploy
- **THEN** the production URL still serves the latest `main` build

### Requirement: Client route refresh
Refreshing a client route SHALL return the application shell with a successful response. `/contact` MUST remain usable after a refresh.

#### Scenario: Contact survives refresh
- **WHEN** a visitor opens the production or preview URL at `/contact` and refreshes
- **THEN** the browser receives the application shell and shows the contact page

### Requirement: Static assets only
The published site SHALL serve static files only. It MUST NOT add a Worker script, server route, or contact-form backend.

#### Scenario: No server entry is published
- **WHEN** the site is deployed
- **THEN** the deployment contains the static build and no Worker request handler
