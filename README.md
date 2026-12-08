<p align="center">
  <img src="/public/favicon.svg" width="50" alt="Logo" />
</p>
<h1 align="center">Personal portfolio</h1>

[![Site preview](/public/site-preview.png)](https://manikdhanjal.com)

My design portfolio to showcase a few projects. Built with [Remix](https://remix.run/), [Three.js](https://threejs.org/), and [Framer Motion](https://www.framer.com/motion/). View the [live site](https://manikdhanjal.com) or check out a live version of the [components storybook](https://storybook.manikdhanjal.com).

## Install & run

Make sure you have nodejs `19.9.0` or higher and npm `9.6.3` or higher installed. Install dependencies with:

```bash
npm install
```

Once it's done start up a local server with:

```bash
npm run dev
```

To view the components storybook:

```bash
npm run dev:storybook
```

## Deployment

I've set up the site using Cloudflare for hosting. Deploy the site to Cloudflare Pages:

```bash
npm run deploy
```

### Netlify

There's also a fully static build for Netlify. It renders every page to HTML, so no server is needed:

```bash
npm run build:netlify   # writes the site to build/netlify
```

`netlify.toml` already points Netlify at that command and folder. On Netlify the theme is saved in the browser instead of a cookie, and the contact form goes to Netlify Forms (turn on form detection for the project, then set up email notifications under Forms).

## Writing a life post

The life page (`/life`) is where I post about things outside work. Each post is one MDX file:

1. Add `app/routes/life.<your-slug>.mdx` (the slug becomes the URL, so use lowercase words and dashes, no dots).
2. Start it with frontmatter:

   ```md
   ---
   title: A weekend in the hills
   abstract: One or two lines that show up on the list page.
   date: '2026-12-08'
   banner: /static/life/hills.jpg
   featured: true
   ---
   ```

   `banner` is optional. Put the photo in `public/static/life/` along with a tiny blurred copy named `hills-placeholder.jpg`. `featured: true` pins the post as the big card on the list page, otherwise the newest post is shown there.
3. Write the post in Markdown below the frontmatter, then add its URL to `public/sitemap.xml`.

## Permissions

I'm cool with anyone using the code or parts of the code for their own site, it is open source so people can learn from it and adapt it. However, I would encourage you to modify the theme and components it to make it your own. If you are using the site's design largely unmodified, I'd appreciate being credited as the designer of the website.

I do not give permission to present any of my projects as your own (this is being actively used as my portfolio site and these are my real projects I've worked on).

## FAQs

<details>
  <summary>How do I change the color on the <code>DisplacementSphere</code> (blobby rotating thing in the background).</summary>
  
  You'll need to edit the fragment shader. [Check out this issue for more details](https://github.com/manikdhanjal/portfolio/issues/19#issuecomment-870996615).
</details>

<details>
  <summary>How do I get the contact form to work?</summary>
  
  To get the contact form working create an AWS account and set up SES (Simple Email service). Then plug in your details into `.dev.vars.example` and rename it to `.dev.vars`. You'll also need to add these as enviroment variables in the Cloudflare dashboard for it to work in production. Or if you don't mind sending through gmail use [nodemailer](https://nodemailer.com/) instead.
</details>
