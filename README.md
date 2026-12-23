# Viktor Pavlovic's personal website

A lightweight, responsive Jekyll website for GitHub Pages. It contains Home, About, Projects, CV, Blog and Contact pages. Ordinary pages need no JavaScript libraries. Technical articles can load MathJax and Plotly on demand.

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

## Technical articles

The live [technical writing demo](https://viktor-pavlovic.github.io/blog/demo/) shows equations and an interactive plot. It is an example page, not a published blog article.

### Images

Save pictures under `assets/images/` and reference them in a post, for example:

```markdown
![An informative description](/assets/images/experiment.jpg)
```

For captions, use a figure and figcaption in HTML.

### LaTeX

MathJax is enabled for blog posts by default. Kramdown accepts double-dollar delimiters for both mathematics within paragraphs and display blocks; MathJax also recognizes single dollar signs for inline math, but Kramdown's double-dollar delimiters are safer for escaping TeX syntax. Use an empty line before and after a display block.

```markdown
An inline equation: $$E=mc^2$$.

$$
\int_0^1 t^2\,dt = \frac13
$$

$$
\begin{equation}
\nabla \cdot \mathbf{E} = \frac{\rho}{\epsilon_0}
\label{eq:gauss}
\end{equation}
$$
```

Opt out for posts with no math by setting `math: false` in the front matter. For regular pages, set `math: true` to enable MathJax.

### Interactive plots

Set `plotly: true` and list the local JavaScript files in the post's front matter:

```yaml
---
title: "An interactive experiment"
plotly: true
plot_scripts:
  - /assets/js/plots/my-chart.js
---
```

Include a plot container in the Markdown article:

```html
<div id="my-chart" class="plot-container" role="img" aria-label="Description of the chart"></div>
```

In `assets/js/plots/my-chart.js`, select the container and render with Plotly:

```js
const chart = document.getElementById('my-chart');
if (chart && window.Plotly) {
  Plotly.newPlot(chart,
    [{x: [0,1,2], y: [0,1,4], type: 'scatter'}],
    {autosize: true, xaxis: {title: {text: 'x'}}, yaxis: {title: {text: 'y'}}},
    {responsive: true, displaylogo: false});
}
```

The site loads Plotly before the deferred plot scripts. For a full example with an interactive slider, see `assets/js/plots/technical-demo.js`. Use unique chart IDs within each post and add text or a data table so the content remains meaningful if scripts cannot load.

MathJax and Plotly are pinned to CDN versions and require network access in the visitor's browser. The site is static, so Python/Jupyter results must be exported as HTML, JavaScript, images, or data; no Python server is required for client-side charts.
