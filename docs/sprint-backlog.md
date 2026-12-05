# Sprint Backlog

One sprint covers the whole MVP for Project 2. Each task is done on its own feature branch that starts from `dev` and comes back to `dev` through a pull request.

| Task | Story | Feature branch | Estimate (hours) | Status |
|------|-------|----------------|------------------|--------|
| T-1 Base Node.js project, lint, syntax check and CI workflow | Setup | `setup/base-project` | 1 | Done |
| T-2 Product backlog and sprint backlog | Setup | `docs/backlogs` | 0.5 | Done |
| T-3 Student and course code rules with tests | US-2, US-3 | `feature/student-and-course-code` | 1 | Done |
| T-4 Study group and study group manager with tests | US-1, US-3 | `feature/study-group-model` | 1.5 | Done |
| T-5 Sign in and sign out pages | US-2 | `feature/sign-in` | 1 | Done |
| T-6 Group list page with course search | US-1 | `feature/group-list` | 1 | Done |
| T-7 Create group page | US-4 | `feature/create-group` | 1 | Done |
| T-8 Group details page with join and leave | US-5 | `feature/join-leave` | 1 | Done |
| T-9 Deployment guide and README | Release | `docs/readme`, `docs/deployment` | 1 | Done |

Total estimate: 9 hours.

## Definition of done

- The code for the task is on its feature branch and pushed.
- Every rule added by the task has a test, and `npm test` passes.
- `npm run check` and `npm run lint` report no errors.
- The pull request into `dev` passed CI and was reviewed and merged by hand.
