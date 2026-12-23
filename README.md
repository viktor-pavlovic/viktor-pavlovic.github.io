# Viktor Pavlovic's personal website

A lightweight, responsive Jekyll website for GitHub Pages. It contains Home, About, Projects, CV, Blog and Contact pages. No JavaScript dependencies or third-party fonts are needed.

## Publishing

Copy all files and folders in this project into the root of the public repository `viktor-pavlovic/viktor-pavlovic.github.io`. Do not nest them in a website folder.

On GitHub, open the repository's Settings → Pages, choose **Deploy from a branch**, select **main** and **/ (root)**, then Save. GitHub Pages should build the site using Jekyll.

Once deployed, the address will be https://viktor-pavlovic.github.io.

## Personalizing

- Home: `index.html`
- Biography: `about/index.md`
- Projects: `projects/index.html`
- CV: `cv/index.md`
- Contact: `contact/index.html`
- Styling: `assets/css/site.css`
- Site-wide name, description and GitHub handle: `_config.yml`

Only include information you're comfortable publishing publicly. The starter pages contain no guessed education, experience, email address or projects.

## Writing blog posts

1. Review and edit the sample in `_drafts/first-post.md`. Drafts are not rendered into your website by GitHub Pages, but their source files remain visible in a public repository. Keep private drafts off GitHub.
2. Create a folder called `_posts` at the root if it does not already exist.
3. Move or copy the edited draft into that folder with a filename such as `2026-12-23-my-first-post.md` (use the actual publication date).
4. Commit the file. Jekyll will automatically render the article and add it to the Blog and Home pages. To unpublish an article, remove it from `_posts`.

The post template uses front matter, for example:

```yaml
---
title: "An article title"
description: "A short summary of the article."
---
```

Then write the article content in Markdown below the front matter.
