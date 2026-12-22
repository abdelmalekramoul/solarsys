// The "Sunlight here" panel, shown near Earth
function SunPanel() {
  const buttons: [string, string][] = [['look', 'Look at Sun (Y)'], ['air', 'Air: on (P)'], ['hour', '+1 hour'], ['min', '+10 min']];
  return (
    <div class="box" id="sunPanel">
      <div id="sunText"></div>
      <div class="gvRow">{buttons.map(([action, text]) => <button data-s={action}>{text}</button>)}</div>
    </div>
  );
}
