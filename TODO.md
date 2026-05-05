# Fix Vite OXC Error in FileUploader.tsx

## Steps:
- [x] 1. Edit app/routes/components/FileUploader.tsx: Remove duplicate file declarations, fix onDrop callback logic, update JSX to use selectedFile, clean formatting.
- [x] 2. Edit app/routes/upload.tsx: Remove unused import, fix typos (page-haeding → page-heading, w-200 → w-[200px]).
- [x] 3. Test with `npm run dev` to verify Vite starts without OXC error. (Server running on http://localhost:5174/ - no OXC error)
- [ ] 4. Test file upload flow.
- [ ] 5. Mark complete.

