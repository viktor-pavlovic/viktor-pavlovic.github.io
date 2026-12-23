---
layout: default
title: Technical writing demo
description: A demonstration of LaTeX equations and a responsive interactive Plotly graph.
nav: blog
math: true
plotly: true
plot_scripts:
  - /assets/js/plots/technical-demo.js
---
<article class="article">
  <a class="back-link" href="{{ '/blog/' | relative_url }}">← Blog</a>
  <header class="article-header">
    <h1>Technical writing demo</h1>
    <p class="lede">An example of mathematical notation and interactive figures in a blog article.</p>
  </header>
  <div class="prose" markdown="1">

## Mathematical notation

An inline expression such as $$\omega=2\pi f$$ fits naturally within a paragraph. A display equation can be set apart on its own line:

$$
u(t)=A\sin(t)
$$

Aligned equations and matrices can also be displayed:

$$
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
$$

## Interactive plot

The figure below shows a sinusoid with an adjustable amplitude. Drag the slider, hover to inspect coordinates, or use the Plotly toolbar to zoom and reset the view.

<figure class="plot-figure">
  <div class="plot-panel">
    <div class="plot-controls">
      <label for="amplitude">Amplitude A</label>
      <input type="range" id="amplitude" min="0.5" max="2.5" step="0.1" value="1" disabled>
      <output id="amplitude-value" for="amplitude">1.0</output>
    </div>
    <p id="plot-status" class="plot-status" role="status">Loading interactive figure…</p>
    <div id="sine-demo" class="plot-container" aria-label="Sine wave plot from zero to two pi radians, with adjustable amplitude."></div>
    <noscript><p>The plot requires JavaScript. The sine function starts at zero, reaches A at π/2, returns to zero at π, reaches −A at 3π/2, and returns to zero at 2π.</p></noscript>
  </div>
  <figcaption>Sine wave: the amplitude changes the peak height without changing the period. At A = 1, the peak and trough are +1 and −1.</figcaption>
</figure>

  </div>
</article>
