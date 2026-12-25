import React from 'react';

// A project's working principle as a ladder of stages on one wire.
export default function SignalPath({ path, label }) {
  return (
    <figure className="path" aria-label={label}>
      <ol>
        {path.map((stage, i) => (
          <li key={i}>
            <div className="path__nodes">
              {stage.nodes.map((n) => (
                <div className="path__node" key={n.t}><b>{n.t}</b>{n.s && <span>{n.s}</span>}</div>
              ))}
            </div>
            {stage.via && <p className="path__via"><span className="sr">passes on: </span>{stage.via}</p>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
