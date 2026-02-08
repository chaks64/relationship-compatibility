import { useMemo, useRef, useState } from 'react';
import './App.css';

const moods = [
  { value: '😄', label: 'Happy' },
  { value: '😐', label: 'Neutral' },
  { value: '😡', label: 'Spicy' },
];

const factTemplates = [
  'Her love for {{food}} increases joy output by 42%.',
  '{{food}} preference detected: instant cuddle bonus activated.',
  '{{food}} obsession equals elite snack compatibility.',
  'Shared snack destiny confirmed by {{food}}.',
];

const buildFact = (food) => {
  const template =
    factTemplates[Math.floor(Math.random() * factTemplates.length)];
  return template.replace('{{food}}', food.toLowerCase());
};

const isMatch = (value, expected) =>
  value.trim().toLowerCase() === expected.toLowerCase();

function App() {
  const [form, setForm] = useState({
    yourName: '',
    theirName: '',
    food: '',
    mood: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [yesSelected, setYesSelected] = useState(false);
  const [factLine, setFactLine] = useState(
    'Her love for spicy ramen increases joy output.'
  );
  const [noStyle, setNoStyle] = useState({ left: '62%', top: '10px' });

  const noBtnRef = useRef(null);
  const ctaRef = useRef(null);

  const mustBeChintan =
    form.yourName.trim() && isMatch(form.yourName, 'Ferina');
  const pairedNameValid = !mustBeChintan || isMatch(form.theirName, 'Chintan');

  const isValid = useMemo(
    () =>
      form.yourName.trim() &&
      form.theirName.trim() &&
      form.food.trim() &&
      form.mood &&
      pairedNameValid,
    [form, pairedNameValid]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    setFactLine(buildFact(form.food.trim()));
    setSubmitted(true);
    setYesSelected(false);
  };

  const reset = () => {
    setSubmitted(false);
    setYesSelected(false);
    setForm({ yourName: '', theirName: '', food: '', mood: '' });
  };

  const moveNoButton = () => {
    const btn = noBtnRef.current;
    const area = ctaRef.current;
    if (!btn || !area) return;

    const areaRect = area.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const padding = 10;

    const maxX = Math.max(padding, areaRect.width - btnRect.width - padding);
    const maxY = Math.max(padding, areaRect.height - btnRect.height - padding);

    const nextLeft = Math.max(padding, Math.random() * maxX);
    const nextTop = Math.max(padding, Math.random() * maxY);

    setNoStyle({ left: `${nextLeft}px`, top: `${nextTop}px` });
  };

  return (
    <div className="app">
      <div className="glow" />
      <div className="mesh" />
      <main>
        <header className="hero">
          <p className="eyebrow">Relationship Compatibility Calculator</p>
          <h1>
            The only 200% accurate, <span>absolutely real</span>
            <br />
            love algorithm.
          </h1>
          <p className="subhead">
            We combine snacks, vibes, and ruthless honesty to deliver a result
            you can totally trust.
          </p>
        </header>

        {!submitted && (
          <section className="card" aria-live="polite">
            <h2>Run the Love Lab</h2>
            <form onSubmit={handleSubmit}>
              <label>
                Your name
                <input
                  type="text"
                  name="yourName"
                  placeholder="e.g. Sofia"
                  value={form.yourName}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Their name
                <input
                  type="text"
                  name="theirName"
                  placeholder="e.g. Leo"
                  value={form.theirName}
                  onChange={handleChange}
                  required
                />
              </label>
              {mustBeChintan && !pairedNameValid && (
                <p className="helper">
                  You are married to Chintan so you don't have any option.
                </p>
              )}
              <label>
                Favorite food
                <input
                  type="text"
                  name="food"
                  placeholder="e.g. Spicy ramen"
                  value={form.food}
                  onChange={handleChange}
                  required
                />
              </label>
              <fieldset>
                <legend>Mood today</legend>
                <div className="radio-row">
                  {moods.map((mood) => (
                    <label className="radio" key={mood.value}>
                      <input
                        type="radio"
                        name="mood"
                        value={mood.value}
                        checked={form.mood === mood.value}
                        onChange={handleChange}
                        required
                      />
                      <span>{mood.value}</span>
                      <span>{mood.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="primary">
                Calculate Compatibility
              </button>
              <p className="microcopy">
                100% fake. 200% adorable. 110% guaranteed smiles.
              </p>
            </form>
          </section>
        )}

        {submitted && (
          <section className="card results">
            <div className="results-header">
              <div>
                <p className="eyebrow">Results are in</p>
                <h2>
                  Compatibility: <span className="score">110%</span>
                </h2>
              </div>
              <div className="badge">
                <span>{form.mood || '💞'}</span>
                <p>
                  {form.yourName && form.theirName
                    ? `${form.yourName} + ${form.theirName}`
                    : 'Sofia + Leo'}
                </p>
                <small>Certified Soulmate</small>
              </div>
            </div>
            <div className="facts">
              <div>
                <h3>Facts detected</h3>
                <p>{factLine}</p>
              </div>
              <div className="pill">{form.food || 'Spicy ramen'}</div>
            </div>
            <ul className="reasons">
              <li>Laughs at my bad jokes ✔️</li>
              <li>Puts up with my nonsense ✔️</li>
              <li>Married me anyway ✔️</li>
            </ul>
            <div className="cta">
              <p>
                Given these scientifically proven results
                <br />
                <span>Will you be my Valentine?</span>
              </p>
              <div className="cta-actions" ref={ctaRef}>
                <button
                  className="primary"
                  type="button"
                  onClick={() => setYesSelected(true)}
                >
                  Yes
                </button>
                <button
                  className="secondary no-btn"
                  type="button"
                  ref={noBtnRef}
                  style={noStyle}
                  onMouseEnter={moveNoButton}
                  onFocus={moveNoButton}
                  onClick={moveNoButton}
                  onTouchStart={moveNoButton}
                >
                  No
                </button>
              </div>
              {yesSelected && (
                <div className="yes-result" aria-live="polite">
                  <span className="popper">🎉</span>
                  <p>Best decision in life.</p>
                  <span className="popper">🎉</span>
                </div>
              )}
            </div>
            <button className="secondary" type="button" onClick={reset}>
              Run it again
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
