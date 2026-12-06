# Church Management System — interface-first build

## Scope
Build a polished, responsive church administration interface with a sign-in screen and an interconnected dashboard. Keep this phase front-end only: do not enable Lovable Cloud, create authentication behavior, or add database/backend code. Start every module with honest empty states rather than seeded or fabricated records.

## What to build
- A branded sign-in page and a responsive dashboard shell with a collapsible desktop sidebar and mobile navigation.
- Dashboard overview, member management, attendance, finance, ministries and departments, events and scheduling, branches, reports and analytics, communication, and settings views.
- Search/filter controls, record forms, detail/edit/delete interactions, validation, confirmations, and clear success/error feedback for front-end workflows. New records remain session-only until backend setup.
- Data-aware overview states: zero/empty summaries and clear no-record views instead of invented metrics, charts, or activity.
- App-specific page metadata and a consistent semantic design system.

## Technical approach
Use the existing TanStack Start routes, installed shadcn components, and installed icon/chart packages. Keep new UI in focused reusable components and route files; preserve existing project configuration. Add or update a small interaction test, inspect the running screens at desktop and mobile sizes, and document the front-end-only storage boundary.

## Decisions held for the user
Wait for the requested visual impression before choosing the design direction. Use “Grace Harbor Church” as the editable working name until the church name is provided.
