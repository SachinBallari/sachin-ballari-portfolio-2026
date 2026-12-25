import React from 'react';
import { Activity, Application, Camera, Chip, CircleSolid, Code, DataBase, Idea, Image, Location, Microphone, MobileAudio, Radar, SendAlt, Settings, Timer, User, VolumeUp } from '@carbon/icons-react';

const icons = { activity: Activity, app: Application, camera: Camera, chip: Chip, code: Code, db: DataBase, dot: CircleSolid, idea: Idea, image: Image, location: Location, mic: Microphone, radar: Radar, send: SendAlt, settings: Settings, timer: Timer, user: User, vibrate: MobileAudio, volume: VolumeUp };

// A project's working principle: stages along one wire. Runs across on wide screens, down on narrow ones.
export default function SignalPath({ path, label }) {
  return (
    <figure className="path" aria-label={label}>
      <ol>
        {path.map((stage, i) => (
          <li key={i} style={{ '--n': stage.nodes.length }}>
            <div className="path__wire">{stage.via && <span><span className="sr">passes on: </span>{stage.via}</span>}</div>
            <div className="path__nodes">
              {stage.nodes.map((n) => {
                const Icon = icons[n.i];
                return <div className="path__node" key={n.t}><Icon size={32} aria-hidden="true" /><b>{n.t}</b>{n.s && <span>{n.s}</span>}</div>;
              })}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
