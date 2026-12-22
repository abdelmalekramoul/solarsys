// Buttons for the "Explore Earth" view
function ExplorePanel(places: any[][]) {
  const labels: [string, string][] = [['tilt', 'Tilt'], ['turn', 'Turn'], ['north', 'North'], ['sun', 'Real sunlight'], ['map', 'Elevation'], ['exit', 'Back to ship']];
  return (
    <div class="box" id="gvUI">
      <div id="gvInfo"></div>
      <div class="gvRow">
        <select id="gvPlace" aria-label="Fly to a place">
          <option value="">Fly to…</option>
          {places.map((p, i) => <option value={i}>{p[0]}</option>)}
        </select>
        <button data-a="in" aria-label="Zoom in">＋</button>
        <button data-a="out" aria-label="Zoom out">−</button>
        {labels.map(([action, text]) => <button data-a={action}>{text}</button>)}
      </div>
      <div class="gvHint">Drag to move · scroll or pinch to zoom · right-drag or Shift-drag to tilt and turn</div>
    </div>
  );
}
