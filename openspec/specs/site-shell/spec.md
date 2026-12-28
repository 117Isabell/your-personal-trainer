# site-shell Specification

## Purpose

Gives every portfolio page one shared frame so later sections can drop into the same header, content area, and footer.

## Requirements

### Requirement: Shared page frame
The site SHALL render every page inside one shared frame that contains a header, a main content region, and a footer.

#### Scenario: Placeholder home uses the frame
- **WHEN** a visitor opens the home route
- **THEN** the page shows the shared header, a main region, and the shared footer

#### Scenario: Main content is replaceable
- **WHEN** a later page supplies its own content
- **THEN** that content appears in the main region without replacing the header or footer

### Requirement: Header identity
The header SHALL show a site name and a primary navigation area. The first navigation items SHALL be Home and Contact, even if Contact is not implemented yet.

#### Scenario: Header is visible on the home page
- **WHEN** a visitor opens the home route
- **THEN** the header shows the site name and the Home and Contact links

#### Scenario: Current page is indicated
- **WHEN** the visitor is on Home
- **THEN** the Home link is marked as the current page

### Requirement: Footer presence
The footer SHALL show the site name and a short line that the portfolio is in progress.

#### Scenario: Footer is visible on the home page
- **WHEN** a visitor opens the home route
- **THEN** the footer shows the site name and the in-progress line

### Requirement: Placeholder home content
The home page SHALL show only a placeholder title and one sentence inside the main region. It MUST NOT include hero, stats, about, testimonial, coaching, or contact sections.

#### Scenario: Home stays a shell
- **WHEN** a visitor opens the home route
- **THEN** the main region contains the placeholder title and sentence and no homepage sections

### Requirement: Document basics
The document SHALL have a page title, a language of English, and a viewport that allows the layout to adapt to the browser width.

#### Scenario: Browser receives the document title
- **WHEN** a visitor opens the home route
- **THEN** the document title identifies the trainer portfolio

#### Scenario: Narrow viewport can scroll
- **WHEN** the browser width is narrower than the desktop frame
- **THEN** the shell remains readable and the page can scroll vertically without a horizontal page scroll
