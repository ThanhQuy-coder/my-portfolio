# 0001. Record Architecture Decisions

- **Date:** 2026-12-16

## Context

DevPortfolio is a static, data-driven React + TypeScript application that will evolve across multiple AI Agent and human sessions (adding routing, case study schemas, styling systems, and deployment configurations). Without lightweight decision records, architectural intent and rejected alternatives are easily lost between sessions.

## Decision

We will record significant architectural, dependency, and deployment decisions as numbered Markdown Architecture Decision Records (ADRs) inside `docs/decisions/`, using [0000-template.md](./0000-template.md) (`Context` → `Decision` → `Rationale` → `Consequences` → `Status`).

## Rationale

Storing ADRs directly in Git alongside the codebase keeps decisions versioned, reviewable in Pull Requests, and discoverable by both developers and AI Agents without external wikis. Keeping each ADR brief avoids documentation overhead for small changes.

## Consequences

- **Positive:** Future sessions understand why specific boundaries, libraries, or build/deployment choices exist before changing them.
- **Negative / Trade-offs:** Contributors and AI Agents must add a short ADR when introducing new architectural dependencies, routing libraries, or deployment targets.

## Status

Accepted
