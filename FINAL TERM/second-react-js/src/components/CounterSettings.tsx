import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Counter } from '../hooks/useDashboard';

interface SettingsProps {
  counter: Counter;
  onSave: (min: number, max: number) => void;
}

function CounterSettings({
  counter,
  onSave
}: SettingsProps) {

  const [min, setMin] = useState(
    String(counter.min)
  );

  const [max, setMax] = useState(
    String(counter.max)
  );

  const [message, setMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const minimum = Number(min);
    const maximum = Number(max);

    if (
      min.trim() === '' ||
      max.trim() === '' ||
      !Number.isSafeInteger(minimum) ||
      !Number.isSafeInteger(maximum) ||
      minimum < 0 ||
      maximum > 1000000 ||
      minimum >= maximum
    ) {
      setMessage('Please enter valid minimum and maximum values.');
      return;
    }

    if (
      counter.values.some(
        value => value < minimum || value > maximum
      )
    ) {
      setMessage(
        'Move the counter inside the new limits and clear its history first.'
      );

      return;
    }

    onSave(minimum, maximum);

    setMessage('Limits updated successfully.');
  }

  return (

    <div className="panel">

      <h3>Counter Settings</h3>

      <form onSubmit={handleSubmit}>

        <div className="settings-grid">

          <div>

            <label>Minimum value</label>

            <input
              type="number"
              min="0"
              max="999999"
              value={min}
              onChange={e => setMin(e.target.value)}
              required
            />

          </div>

          <div>

            <label>Maximum value</label>

            <input
              type="number"
              min="1"
              max="1000000"
              value={max}
              onChange={e => setMax(e.target.value)}
              required
            />

          </div>

        </div>

        <button
          className="primary full-width"
          type="submit"
        >
          Apply Limits
        </button>

        {message && (
          <p className="muted" role="status">
            {message}
          </p>
        )}

      </form>

    </div>
  );
}

export default CounterSettings;