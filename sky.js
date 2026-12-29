// Works out what the sky looks like where the visitor is, from their own clock, time zone and the season.
// To preview another time, add ?hour= to the address, for example ?hour=21
window.Sky = (() => {
  const asked = parseFloat(new URLSearchParams(location.search).get('hour'));
  const PHASES = {
    night: { sky: ['#081330', '#0f2650', '#1c4478'], bar: '#0a1738', far: '#12335a', hill: '#16483f', grass: '#1c5a45', blade: '#2b7a58', cloud: '#2c4a7d' },
    dawn: { sky: ['#ffb59e', '#ffd9ab', '#fff0cf'], bar: '#ffc7a3', far: '#d6a6a0', hill: '#9dbb7d', grass: '#79b562', blade: '#a2d27f', cloud: '#fff4e6' },
    day: { sky: ['#6cc4f5', '#a5defa', '#d9f3ff'], bar: '#8dd3f8', far: '#8fcfb4', hill: '#7cc76a', grass: '#58b153', blade: '#8fd873', cloud: '#ffffff' },
    dusk: { sky: ['#3a2460', '#87396b', '#ab4638'], bar: '#3a2460', far: '#5b2c5e', hill: '#4a4a56', grass: '#3f6a4a', blade: '#679a5c', cloud: '#c76a77' },
  };
  function read() {
    const d = new Date(), hour = asked >= 0 && asked < 24 ? asked : d.getHours() + d.getMinutes() / 60, y = d.getFullYear();
    const jan = -new Date(y, 0, 1).getTimezoneOffset() / 60, jul = -new Date(y, 6, 1).getTimezoneOffset() / 60, now = -d.getTimezoneOffset() / 60;
    const lat = jul > jan ? 32 : jan > jul ? -33 : 12, day = (d - new Date(y, 0, 0)) / 864e5; // clocks that change in summer tell us which half of the world this is
    const tilt = .4093 * Math.sin(2 * Math.PI * (day - 81) / 365), half = 12 / Math.PI * Math.acos(Math.max(-1, Math.min(1, -Math.tan(lat * Math.PI / 180) * Math.tan(tilt))));
    const noon = 12.55 + now - Math.min(jan, jul), rise = noon - half - .07, set = noon + half + .07;
    const phase = hour < rise - .7 || hour >= set + .7 ? 'night' : hour < rise + 1 ? 'dawn' : hour < set - .6 ? 'day' : 'dusk';
    const sun = hour > rise - .8 && hour < set + .9, long = 24 - (set - rise);
    const along = sun ? (hour - rise + .8) / (set - rise + 1.7) : ((hour - set + 24) % 24) / long; // how far the sun or moon has travelled
    return { phase, sun, along: Math.max(0, Math.min(1, along)), hour, preview: asked >= 0 && asked < 24, ...PHASES[phase] };
  }
  const apply = s => { document.documentElement.dataset.phase = s.phase; document.querySelector('meta[name=theme-color]').content = s.bar; return s; };
  let state = apply(read());
  return { get state() { return state; }, update() { const old = state.phase; state = apply(read()); return old !== state.phase; } };
})();
