# Private Student Video Portfolio

A static website for GitHub Pages. **All content is encrypted** (AES-256). Student names, chapters and YouTube links can only be read after signing in. Anyone who opens `data.js` without a password sees only scrambled text.

## Files
- `index.html` – the website (contains no student data)
- `data.js` – the encrypted data
- `videos/` – encrypted `.enc` video files (only if you upload videos from a computer)

## Put it on GitHub Pages
1. Create a new repository on GitHub.
2. **Add file → Upload files**: drag in `index.html`, `data.js`, `README.md` and the `videos` folder. Commit.
3. **Settings → Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
4. After about a minute the site is at `https://<your-username>.github.io/<repo-name>/`.

## Roles
- **Admin**: add, rename, reorder and delete chapters; add, edit and delete students; add, change and remove videos; manage users.
- **Staff**: view only.
Passwords must be at least 10 characters. **There is no password recovery.** If every admin password is lost, the data can't be decrypted, so keep the passwords somewhere safe (a password manager).

## How editing works
1. Sign in as admin and make your edits. They are saved, encrypted, in your browser.
2. Click **Export data.js** and upload it to the repository (it replaces the old one).
3. Once the site updates, click **Discard changes**.

## Removing a user
Removing a user changes the site key, so their old password stops working, even on old copies of the site. After that, every other user needs a new password: set them in **Manage users**, then export.

## Videos
- **YouTube link (recommended).** Set each video to **Unlisted** on YouTube. Encryption hides the links on this site, but a **Public** video can still be found through YouTube search or the student's channel.
- **Upload from computer.** The video is encrypted in your browser and downloaded as a `.enc` file. Upload that file into `videos/`, never the original. Keep files under ~90 MB.

## Limits to know
- Anyone with a valid login can watch the videos and see the links. Give accounts only to people you trust.
- The repository can stay public because the data is encrypted. A private repository is an extra layer, but GitHub Pages on a private repo needs a paid GitHub plan.
- `<meta name="robots" content="noindex">` asks search engines not to list the site.
