# START-HERE.md: portfolio

## First-time setup (Windows, PowerShell)

1. Make a free **Neon** project (neon.tech, region Singapore) and copy the **pooled** connection string.
2. In the project folder:
   ```powershell
   cd D:\projects\portfolio
   npm install
   copy .env.example .env.local
   ```
3. Open `.env.local` and fill in `DATABASE_URL` and `BETTER_AUTH_SECRET` (the file shows how to make one).
4. ```powershell
   npm run db:push
   npm run db:seed
   npm run admin:create -- --email you@example.com --password "at least 10 characters" --name "Ahmed"
   npm run dev
   ```
5. Site: http://localhost:3000. Admin: http://localhost:3000/admin

`db:seed` adds your profile and starting skills to an empty database. It never overwrites anything.
Forgot the password? Run `admin:create` again with the same email and a new password.

## Picture uploads (optional)
Add the three `CLOUDINARY_...` values to `.env.local` and restart. Without them you can still paste picture addresses. Skill logos never need Cloudinary.

## Going live on Vercel
1. Push to a GitHub repo and import it in Vercel.
2. Add the same variables. `BETTER_AUTH_URL` must be the real address, like `https://your-name.vercel.app`, with no slash at the end.
3. Run `npm run db:push` and `db:seed` before the first deploy, because the build reads the database.

## Starting a new AI chat
Attach `AI_CONTEXT.md` and connect `D:\projects\portfolio`.
