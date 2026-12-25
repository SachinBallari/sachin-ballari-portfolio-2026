import React from 'react';
import Icon from './Icon';

const names = { activity: 'Wave', app: 'Widget', camera: 'Camera', chip: 'Cube', code: 'Code', db: 'Storage', dot: 'Circle', idea: 'Lightbulb', image: 'Image', location: 'MapPin', mic: 'Mic', radar: 'Pulse', send: 'Send', settings: 'Sliders', timer: 'Timer', user: 'User', vibrate: 'Vibrate', volume: 'Speaker', brain: 'Brain' };

// A project's working principle: each stage is a tile, and the link says what passes to the next one.
export default function SignalPath({ path, label }) {
  return (
    <figure className="path" aria-label={label}>
      <ol>
        {path.map((stage, i) => (
          <li key={i} style={{ '--n': stage.nodes.length }}>
            <div className="path__tile">
              {stage.nodes.map((n) => <div className="path__node" key={n.t}><Icon name={names[n.i]} size={24} /><b>{n.t}</b>{n.s && <span>{n.s}</span>}</div>)}
            </div>
            {stage.via && <p className="path__link"><i aria-hidden="true" /><span><span className="sr">passes on </span>{stage.via}</span></p>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
