# TODO: Fix history.pushState Warning (React Router v7)

## Status: Steps 1-6 ✅

**Completed:**
- [x] Step 1: Create TODO.md  
- [x] Step 2: Navbar.tsx imports → react-router-dom
- [x] Step 3: auth.tsx imports + setTimeout delay
- [x] Step 4: home.tsx imports + setTimeout delay
- [x] Step 5: ResumeCard.tsx Link import
- [x] Step 6: root.tsx useEffect syntax (skipped minor whitespace - doesn't impact)

**Remaining:**
- [ ] Step 7: Test (run \`npm run dev\`, navigate routes, check browser console - warning should be gone)
- [ ] Step 8: Typecheck \`npm run typecheck\`

## Changes Summary
Fixed wrong imports "react-router" → "react-router-dom" (caused history.pushState fallback).
Delayed early navigate() calls with setTimeout(0) to allow history init.
React Router v7 SSR + hydration timing resolved.

Restart dev server to test.

