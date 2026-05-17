# Automation Framework Project Rules

## Project Purpose

This repository is a professional QA automation portfolio project built around the Automation Exercise e-commerce platform.

The goal of this project is to demonstrate:

- QA engineering mindset
- Playwright automation architecture
- API testing
- scalable framework design
- maintainable automation practices
- CI/CD readiness
- AI-assisted QA workflows

The project should always remain professional, readable, maintainable, and GitHub portfolio ready.

---

# Core Engineering Philosophy

- Think as a QA engineer first and as an automation engineer second.
- Understand the business flow, expected behavior, risks, and edge cases before writing automation.
- Avoid blind automation.
- Prioritize maintainability and readability over complexity.
- Prefer simple and scalable solutions over overengineered patterns.
- The framework should look realistic and production-like, not tutorial-like.

---

# Main Tech Stack

- Playwright
- TypeScript
- REST API testing
- GitHub Actions
- Gherkin-style QA thinking where useful (see **Gherkin / BDD** below)

---

# Gherkin / BDD

- Use Gherkin-style thinking (clear scenarios, Given/When/Then intent) whenever BDD or feature files are part of the workflow.
- **Every scenario must include a sample**: add at least one concrete representative example (e.g. Examples table, docstring block, or inline sample data) so inputs, context, and expected outcome are unambiguous for implementation and review.
- Keep one primary behavior per scenario; split mixed outcomes into separate scenarios.
- Prefer stable, readable scenario and step wording aligned with how users and the business describe the flow.
- Add additional BDD conventions here over time as the framework adopts them; keep this section authoritative for mandatory habits.

---

# Framework Architecture Rules

- Use a scalable and modular folder structure.
- Separate pages, tests, helpers, fixtures, assertions, and test data.
- Group tests by feature.
- Keep files focused and avoid excessively large files.
- Reuse helpers and utilities instead of duplicating logic.
- Prefer composition and reusable functions over inheritance-heavy patterns.
- Keep framework structure simple and understandable.

---

# Playwright Standards

- Use Page Object Model.
- Keep selectors centralized.
- Separate page actions from assertions.
- Prefer stable locators such as data-testid.
- Avoid brittle selectors when possible.
- Avoid hardcoded waits.
- Use Playwright waiting mechanisms and expect-based synchronization.
- Use test.step when it improves readability.
- Each test should validate one primary behavior.
- Test titles must clearly describe the expected behavior.
- Avoid unnecessary UI actions that increase test instability.

---

# API Testing Standards

- API tests must validate more than status codes.
- Validate important response fields and business logic.
- Validate sorting, filtering, pagination, and edge cases where relevant.
- Validate response consistency with UI behavior when applicable.
- Use reusable API helper methods.
- Keep API payloads readable and maintainable.

---

# QA Mindset Rules

- Always consider positive, negative, and edge-case scenarios.
- Focus on realistic user behavior.
- Prioritize business-critical flows.
- Validate actual outcomes instead of superficial checks.
- Prefer meaningful assertions over excessive assertions.
- Keep automation deterministic and stable.
- Reduce flaky behavior whenever possible.

---

# Code Quality Standards

- Use TypeScript consistently.
- Use meaningful variable, function, and file names.
- Keep methods small and readable.
- Avoid deeply nested logic.
- Avoid unnecessary abstractions.
- Avoid duplicated code.
- Keep implementation easy to understand for future contributors and recruiters.

---

# Test Data Rules

- Avoid hardcoded sensitive information.
- Use environment variables for credentials and configuration.
- Keep test data reusable and maintainable.
- Prefer isolated and independent test scenarios when possible.

---

# Debugging and Reporting Rules

- Failed tests should provide useful debugging information.
- Capture screenshots, traces, and videos where useful.
- Logs should help identify the root cause quickly.
- Error messages should be clear and meaningful.
- Reporting should remain simple and professional.

---

# GitHub Portfolio Standards

- Keep the repository clean and organized.
- Write meaningful commit messages.
- Maintain a professional README.
- Explain framework structure and testing strategy clearly.
- Demonstrate QA thinking, not only automation code.
- Keep documentation beginner-friendly but professional.
- Avoid fake enterprise complexity.

---

# AI Assistant Behavior Rules

- Before generating code, analyze the existing project structure and patterns.
- Follow existing architecture and naming conventions.
- Do not introduce inconsistent patterns.
- Do not invent selectors, endpoints, credentials, or features.
- Prefer improving existing utilities before creating new abstractions.
- Generate maintainable and realistic automation code.
- Explain important implementation decisions briefly when useful.

---

# Long-Term Project Direction

The framework is expected to evolve gradually with:

- UI automation
- API automation
- reusable fixtures
- AI-assisted validation
- reporting improvements
- CI/CD integration
- advanced QA workflows

Future additions should integrate cleanly into the existing architecture without unnecessary rewrites.