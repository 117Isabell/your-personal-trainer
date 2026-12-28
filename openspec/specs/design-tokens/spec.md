# design-tokens Specification

## Purpose

Defines the Light visual tokens the portfolio uses so later pages share the same color, type, and spacing.

## Requirements

### Requirement: Light color tokens
The site SHALL expose the Light palette as reusable tokens: primary `#F9652F`, yellow `#F5B614`, white `#FFFFFF`, white-90 `#E5E5E5`, white-80 `#F8F8F8`, black `#000000`, black-80 `#121212`, black-60 `#1C1C1C`, and black-50 `#767676`.

#### Scenario: Primary accent is available
- **WHEN** a later page requests the primary accent
- **THEN** the token resolves to `#F9652F`

#### Scenario: Body text color is available
- **WHEN** a later page requests the default body text color
- **THEN** the token resolves to `#000000` on a light surface

### Requirement: Light type tokens
The site SHALL expose heading and body type tokens for the Light design, including heading sizes of 65, 64, 48, 40, and 31, and body sizes of 20, 16, and 14. The display script token SHALL be 32.

#### Scenario: A heading uses the heading scale
- **WHEN** the shell renders a page title
- **THEN** it uses a heading token from the Light scale rather than an unnamed font size

#### Scenario: Body copy uses the body scale
- **WHEN** the shell renders supporting text
- **THEN** it uses a body token from the Light scale

### Requirement: Shared spacing
The site SHALL use a shared spacing scale based on an 8-pixel step for padding, gaps, and section insets.

#### Scenario: Page content uses the shared scale
- **WHEN** the shell lays out the header, main region, and footer
- **THEN** their padding and gaps come from the shared spacing scale
