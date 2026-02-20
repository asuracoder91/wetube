# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

WeTube — a YouTube-clone video sharing web application built with Node.js, Express, Pug, MongoDB, and Webpack.

## Commands

- `npm run dev:server` — Start dev server with nodemon + babel-node (port 4000)
- `npm run dev:assets` — Start Webpack in watch mode (JS + SCSS bundling)
- `npm run build` — Production Webpack build

Run both `dev:server` and `dev:assets` in separate terminals for development.

## Architecture

- **Pattern**: MVC (Model-View-Controller)
- **Server**: Express.js with Babel (ES modules)
- **Views**: Pug templates in `/views`
- **Database**: MongoDB with Mongoose ODM
- **Auth**: bcrypt password hashing + express-session + connect-mongo
- **Uploads**: Multer (local storage in `/uploads`)
- **Frontend**: Webpack bundles JS + SCSS → `/assets`

## File Structure

```
src/
├── init.js              # Entry point, starts server
├── server.js            # Express app configuration
├── db.js                # MongoDB connection
├── middlewares.js        # Auth guards, multer config, locals
├── controllers/         # Business logic (userController, videoController)
├── models/              # Mongoose schemas (User, Video, Comment)
├── routers/             # Express routers (root, user, video, api)
└── client/              # Frontend (Webpack entry points + SCSS)
views/                   # Pug templates
```

## Routing

- `/` — Home (video list)
- `/join`, `/login` — Auth pages
- `/search` — Video search
- `/users/:id` — User profile
- `/users/edit` — Edit profile
- `/users/change-password` — Change password
- `/videos/upload` — Upload video
- `/videos/:id` — Watch video (with video player + comments)
- `/videos/:id/edit` — Edit video
- `/videos/:id/delete` — Delete video
- `/api/videos/:id/view` — Register view (POST)
- `/api/videos/:id/comment` — Create comment (POST)
- `/api/comments/:id` — Delete comment (DELETE)

## Environment Variables (.env)

- `COOKIE_SECRET` — Session secret key
- `DB_URL` — MongoDB connection string

## Key Conventions

- MongoDB ObjectId regex in routes: `[0-9a-f]{24}`
- Hashtags stored as array, formatted with `#` prefix via `Video.formatHashtags()`
- Session-based auth with `req.session.loggedIn` and `req.session.user`
- Middleware guards: `protectorMiddleware` (logged-in only), `publicOnlyMiddleware` (logged-out only)

# currentDate
Today's date is 2026-02-20.
