(() => {
  'use strict';
  const chart = document.getElementById('sine-demo');
  const slider = document.getElementById('amplitude');
  const output = document.getElementById('amplitude-value');
  const status = document.getElementById('plot-status');
  if (!chart || !slider || !output || !status) return;

  if (!window.Plotly) {
    status.textContent = 'The interactive chart could not load. The sine wave has a peak at π/2 and a trough at 3π/2.';
    return;
  }

  const x = Array.from({length: 241}, (_, i) => i * 2 * Math.PI / 240);
  const wave = amplitude => x.map(t => amplitude * Math.sin(t));
  const plot = [{
    x,
    y: wave(1),
    type: 'scatter',
    mode: 'lines',
    line: {color: '#244d43', width: 3},
    hovertemplate: 't = %{x:.2f} rad<br>u(t) = %{y:.3f}<extra></extra>'
  }];

  const layout = {
    autosize: true,
    paper_bgcolor: '#ffffff',
    plot_bgcolor: '#ffffff',
    font: {family: 'Arial, sans-serif', color: '#202323', size: 13},
    margin: {l: 64, r: 16, t: 42, b: 52},
    xaxis: {
      title: {text: 't (radians)'},
      tickmode: 'array',
      tickvals: [0, Math.PI/2, Math.PI, 3*Math.PI/2, 2*Math.PI],
      ticktext: ['0', 'π/2', 'π', '3π/2', '2π'],
      gridcolor: '#dedfd7',
      range: [0, 2*Math.PI]
    },
    yaxis: {title: {text: 'u(t)'}, range: [-2.7, 2.7], gridcolor: '#dedfd7', zerolinecolor: '#949e96'},
    showlegend: false,
    hovermode: 'closest',
    dragmode: 'zoom'
  };

  window.Plotly.newPlot(chart, plot, layout, {
    responsive: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d']
  }).then(() => {
    status.hidden = true;
    slider.disabled = false;
    slider.addEventListener('input', () => {
      const amplitude = Number(slider.value);
      output.value = amplitude.toFixed(1);
      window.Plotly.restyle(chart, {y: [wave(amplitude)]}, [0]);
    });
  }).catch(() => {
    status.hidden = false;
    status.textContent = 'The interactive chart could not be rendered. The sine wave has a period of 2π.';
  });
})();
