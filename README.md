# Inventory 360 web app
1. Start the backend on port 3000.
2. In Google Cloud Console add http://localhost:5173 to the OAuth client's authorised JavaScript origins.
3. `npm install && npm run dev`, then open http://localhost:5173

Structure: app (store), api, features (slices, sagas), components, layouts, pages.
For production, serve `dist/` from the same domain as the API.

Login is saved in the browser (localStorage) until you sign out. Profile, dashboard charts and create/details/edit screens match the mobile app.
Needs backend with /api/me (inventory360.zip, latest).
# inventory360-frontend
