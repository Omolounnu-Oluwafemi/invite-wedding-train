import { useEffect, useRef, useState } from 'react';
import { COUPLE, MUSIC_SRC, MUSIC_VOLUME } from './config';
import { useMusic } from './useMusic';
import { clearButterflies, flutter, glowBurst, petals, reducedMotion, welcomeButterflies } from './effects';
import SvgDefs from './components/SvgDefs';
import Envelope from './components/Envelope';
import Welcome from './components/Welcome';
import Letter from './components/Letter';
import Reveal from './components/Reveal';
import GlowLights from './components/GlowLights';
import MuteButton from './components/MuteButton';

// The opening sequence: each class is added to the root at its time (ms).
// The CSS in index.css animates each stage.
const STEPS = [
  ['untie', 0],     // medallion spins away
  ['slip', 550],    // twine slides off
  ['lifted', 1150], // flap opens
  ['under', 1650],  // flap tucks behind the card
  ['rising', 1800], // card rises out
  ['gone', 3000],   // envelope drops away
  ['show', 3400],   // welcome card appears
];

export default function App() {
  const [phases, setPhases] = useState([]);
  const [guest, setGuest] = useState(null); // { name, team } once the form is sent
  const [reading, setReading] = useState(false); // false while the title sequence plays
  const [round, setRound] = useState(0);    // bumps on "open again" to reset everything
  const timers = useRef([]);
  const envRef = useRef(null);
  const nameRef = useRef(null);
  const sheetRef = useRef(null);
  const music = useMusic(MUSIC_SRC, MUSIC_VOLUME);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    clearButterflies();
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const open = () => {
    if (phases.length) return;
    music.start();
    const reduce = reducedMotion();
    STEPS.forEach(([cls, t]) => later(() => setPhases((p) => [...p, cls]), reduce ? 0 : t));
    if (!reduce) {
      later(() => envRef.current && flutter(envRef.current.getBoundingClientRect(), 18), 1500);
      later(() => envRef.current && glowBurst(envRef.current.getBoundingClientRect()), 2900);
    }
    later(() => nameRef.current?.focus({ preventScroll: true }), reduce ? 50 : 4200);
  };

  const reveal = ({ name, fullName, team, role }) => {
    setGuest({ name, fullName, team, role });
    setReading(false);
    if (!reducedMotion()) welcomeButterflies(3);
  };

  const openLetter = () => {
    setReading(true);
    if (sheetRef.current) sheetRef.current.scrollTop = 0;
    if (!reducedMotion()) petals(28, guest?.team === 'bride');
  };

  const again = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    clearButterflies();
    setGuest(null);
    setReading(false);
    setPhases([]);
    setRound((r) => r + 1);
  };

  const bride = guest?.team === 'bride';
  const paperClass = ['paper', reading ? 'lit' : 'asking', reading && bride && 'bride'].filter(Boolean).join(' ');

  return (
    <>
      <SvgDefs />
      <MuteButton visible={music.ready} muted={music.muted} onToggle={music.toggle} />

      <div className={[...phases, guest && !reading && 'intro'].filter(Boolean).join(' ')} key={round}>
        <Envelope ref={envRef} opened={phases.length > 0} onOpen={open} />

        <div className="sheet" ref={sheetRef}>
          <div className={paperClass}>
            <GlowLights active={reading} bride={bride} seed={guest ? guest.name + guest.team : ''} />

            {reading ? (
              <Letter
                name={guest.name}
                role={guest.role}
                team={guest.team}
                onYes={() => !reducedMotion() && petals(18, bride)}
                onAgain={again}
                scroller={sheetRef}
              />
            ) : guest ? null : (
              <>
                <img className="mini-logo" src="/logo.png" alt="" draggable="false" />
                <Welcome inputRef={nameRef} onSubmit={reveal} />
              </>
            )}
          </div>
        </div>

        {guest && !reading && <Reveal name={guest.fullName} team={guest.team} role={guest.role} onDone={openLetter} />}
      </div>

      <noscript>An invitation from {COUPLE.groom} and {COUPLE.bride}.</noscript>
    </>
  );
}
