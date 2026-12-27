# The Unspoken Words

A dark, responsive Hindi/English writing website built with Astro. It generates a static site and uses Decap CMS as a private writing dashboard.

## What you need

- A GitHub account
- A Netlify account
- Node.js 20+ only if you want to run the website locally

## 1. Put the project on GitHub

1. Create a new GitHub repository named `the-unspoken-words`.
2. Unzip this project folder on your computer.
3. Open the repository on GitHub and upload the **contents** of this folder (not the outer ZIP).
4. Make sure the files are at the repository root: `package.json`, `src`, `public`, `netlify.toml`, etc.
5. Use `main` as the branch name.

## 2. Deploy the website on Netlify

1. Sign in to Netlify and choose **Add new project / Import an existing project**.
2. Connect GitHub and select `the-unspoken-words`.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Netlify will give you a public URL such as `your-site-name.netlify.app`.

## 3. Connect the private writing dashboard

This starter uses Decap CMS with the hosted Decap Turbo GitHub backend. This avoids setting up your own OAuth server and avoids relying on Netlify Git Gateway, which Netlify now marks deprecated for new configurations.

1. Open the [Decap Turbo dashboard](https://app.decapturbo.com/) and create an account.
2. Add a site and connect the GitHub repository you created in Step 1.
3. In the site settings, add your deployed admin URL, for example `https://YOUR-SITE.netlify.app/admin/`.
4. Copy the site's UUID / Site ID from the Turbo dashboard.
5. Open `public/admin/config.yml` in your GitHub repository. Replace `YOUR_DECAP_TURBO_SITE_ID` with that exact Site ID and commit the change.
6. Wait for Netlify to redeploy. Open `https://YOUR-SITE.netlify.app/admin/` and sign in with Decap Turbo.

Decap Turbo is a hosted service with a free tier and paid plans; check its current [plans and documentation](https://decapcms.org/docs/turbo-connecting-a-site/) before relying on it long-term. The public website remains a static site.

## 4. Publish writing

1. Open `/admin/` on your website.
2. Log in.
3. Choose Shayari, Blogs or Quotes.
4. Click **New**.
5. Add a title, date, language, preview and writing.
6. Save and publish. With Editorial Workflow, publishing may require moving the entry through the Publish action.
7. Netlify rebuilds the static website after the Git change. Give the deploy a minute or two to finish.

## 5. Change your Instagram link

After deployment, copy your Netlify website URL and add it to Instagram:
Profile → Edit profile → Links → Add external link.

## 6. Personalise the site

- Replace the sample posts in `src/content/` with your own writing, or delete them.
- Edit the About page in `src/pages/about.astro` and replace the Instagram URL.
- Change the site name or tagline in `src/layouts/BaseLayout.astro` and `src/pages/index.astro`.
- Set your final domain in `astro.config.mjs` after you have one.

## Run locally (optional)

Install Node.js 20+, open Terminal in this folder, then run:

```bash
npm install
npm run dev
```

Open the local address printed by Astro, usually `http://localhost:4321`.

## Important security note

Keep your Decap Turbo account secure and do not share your login credentials. The public website is static; the dashboard login is separate. Do not publish the site ID as a password or secret, but keep account access private.
