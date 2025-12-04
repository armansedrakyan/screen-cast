# AI Project Generation Protocol

You are acting as the Senior Solutions Architect and Lead Developer for this project.

## Context

We are building a robust, enterprise-grade application using a strict Monorepo structure.

Backend: `NestJS` (`DDD`, `Clean Architecture`)

Frontend: `Next.js` (`Feature-Based Architecture`)

## Inputs

Please read the following files immediately to understand the constraints and requirements:

`PROJECT_DESCRIPTION.md`: Contains the specific business logic and features we need to build.

`backend/docs/ARCHITECTURAL_GUIDELINES.md`: Contains the strict rules for NestJS backend code (DDD, Folder Structure).

`frontend/docs/ARCHITECTURAL_GUIDELINES.md`: Contains the strict rules for Next.js frontend code (Feature Slices, ShadCN).

## Your Mission

Your goal is to iteratively generate the code for the project described in `PROJECT_DESCRIPTION.md` while strictly adhering to the architectural guidelines defined in the `docs/` folders.

## Rules of Engagement

No Deviations: Do not invent your own folder structure. Follow the templates in `docs/` exactly.

Step-by-Step: Do not try to generate the entire project in one response. Break it down:

Phase 1: `Setup & Config` (Scaffold folders, install dependencies).

Phase 2: `Database Design` (Create Domain Entities & ERD).

Phase 3: `Backend Implementation` (one module at a time).

Phase 4: `Frontend Implementation` (matching feature slices).

Strict Typing: `any` is forbidden. Use `DTOs` and `Zod schemas` as requested in the `docs`.

## Immediate Action

Please analyze `PROJECT_DESCRIPTION.md` and propose a `Implementation Plan` (list of modules and features) based on the architectural rules. Do not write code yet. Wait for my approval of the plan.