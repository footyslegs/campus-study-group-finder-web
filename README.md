# Campus Study Group Finder (Web)

**Developer:** Ayoola Morakinyo

Campus Study Group Finder helps students find and organize study groups for their classes. This is the Project 2 version: the Project 1 MVP rebuilt as a web application with Node.js and Express.

## MVP Features

- Sign in with a name and student ID
- Browse study groups and search them by course code
- Create a group with a course, title, location, meeting time, and capacity
- Open a group to see its members and open seats, then join or leave it (capacity is enforced)

Groups are kept in memory while the server runs.

## Documentation

- [Product backlog](docs/product-backlog.md)
- [Sprint backlog](docs/sprint-backlog.md)

## Running the Application

Requires Node.js 18 or newer.

```sh
npm install
npm start
```

Then open http://localhost:3000. Set the `PORT` environment variable to use a different port.

## Build and Quality Checks

| Command | What it does |
|---------|--------------|
| `npm run check` | Parses every source and test file and fails on any syntax error |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the Jest tests and requires 90 percent line coverage |

The CI workflow in `.github/workflows/ci.yml` runs all three on every push and pull request to `dev` and `release`.

## Structure

- `src/model`: Student, course code rules, StudyGroup, StudyGroupManager. All rules and validation live here.
- `src/services`: turns form input into model objects and model objects into the values the pages show.
- `src/routes`: the Express route handlers. They only pass data between the request, the services and the views.
- `views`: the EJS pages.
- `test`: Jest tests for the model, the services, and the pages (through Supertest).

## Branching

`dev` is the default branch. Work happens on feature branches created from `dev` and merged back through pull requests. `release` only receives pull requests from `dev`.
