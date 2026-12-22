// A tiny helper that turns TSX tags into real page elements
declare namespace JSX {
  interface IntrinsicElements { [tag: string]: any }
  type Element = HTMLElement;
}
function h(tag: string, props: any, ...children: any[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) el.setAttribute(key, String(value));
  el.append(...children.flat());
  return el;
}
