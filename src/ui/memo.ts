import { Component, h, type FunctionComponent } from 'preact';

/** Keeps a part of the screen as it is while its properties stay the same. */
export function memo<P extends object>(Part: FunctionComponent<P>, same: (a: P, b: P) => boolean): FunctionComponent<P> {
  class Kept extends Component<P> {
    override shouldComponentUpdate(next: P) { return !same(this.props, next); }
    override render() { return h(Part, this.props); }
  }
  return props => h(Kept, props);
}
