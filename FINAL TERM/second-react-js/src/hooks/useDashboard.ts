import { useEffect, useReducer } from 'react';

export interface Counter {
  id: string;
  name: string;
  values: number[];
  cursor: number;
  step: string;
  min: number;
  max: number;
  changes: number;
}

interface Dashboard {
  counters: Counter[];
  activeId: string;
  darkMode: boolean;
}

type CounterAction =
  | { type: 'increase' }
  | { type: 'decrease' }
  | { type: 'reset' }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'clear' }
  | { type: 'step'; value: string }
  | { type: 'limits'; min: number; max: number };

type Action =
  | CounterAction
  | { type: 'toggleTheme' }
  | { type: 'add'; id: string; name: string }
  | { type: 'select'; id: string }
  | { type: 'remove'; id: string };

const STORAGE_KEY = 'smart-counter-v3';

function createCounter(id: string, name: string): Counter {
  return {
    id,
    name,
    values: [0],
    cursor: 0,
    step: '1',
    min: 0,
    max: 9999,
    changes: 0,
  };
}

const initialState: Dashboard = {
  counters: [createCounter('counter-1', 'Main Counter')],
  activeId: 'counter-1',
  darkMode: true,
};

function loadDashboard(): Dashboard {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
      const saved: Dashboard = JSON.parse(data);

      if (
        Array.isArray(saved.counters) &&
        saved.counters.length > 0 &&
        saved.counters.some(c => c.id === saved.activeId)
      ) {
        return saved;
      }
    }
  } catch {
    console.warn('Could not load saved dashboard');
  }

  return initialState;
}

function addValue(counter: Counter, value: number): Counter {
  const current = counter.values[counter.cursor];

  const next = Math.max(
    counter.min,
    Math.min(counter.max, value)
  );

  if (next === current) {
    return counter;
  }

  const values = [
    ...counter.values.slice(0, counter.cursor + 1),
    next,
  ].slice(-100);

  return {
    ...counter,
    values,
    cursor: values.length - 1,
    changes: counter.changes + 1,
  };
}

function updateCounter(
  counter: Counter,
  action: CounterAction
): Counter {

  const current = counter.values[counter.cursor];
  const step = Number(counter.step);

  switch (action.type) {

    case 'increase':
      return Number.isSafeInteger(step) && step > 0
        ? addValue(counter, current + step)
        : counter;

    case 'decrease':
      return Number.isSafeInteger(step) && step > 0
        ? addValue(counter, current - step)
        : counter;

    case 'reset':
      return addValue(counter, counter.min);

    case 'undo':
      return {
        ...counter,
        cursor: Math.max(0, counter.cursor - 1),
      };

    case 'redo':
      return {
        ...counter,
        cursor: Math.min(
          counter.values.length - 1,
          counter.cursor + 1
        ),
      };

    case 'step':
      return {
        ...counter,
        step: action.value,
      };

    case 'limits':
      if (
        !Number.isSafeInteger(action.min) ||
        !Number.isSafeInteger(action.max) ||
        action.min < 0 ||
        action.max > 1000000 ||
        action.min >= action.max ||
        counter.values.some(
          v => v < action.min || v > action.max
        )
      ) {
        return counter;
      }

      return {
        ...counter,
        min: action.min,
        max: action.max,
      };

    case 'clear':
      return {
        ...counter,
        values: [current],
        cursor: 0,
        changes: 0,
      };
  }
}

function reducer(state: Dashboard, action: Action): Dashboard {

  switch (action.type) {

    case 'toggleTheme':
      return {
        ...state,
        darkMode: !state.darkMode,
      };

    case 'add':
      return {
        ...state,
        counters: [
          ...state.counters,
          createCounter(action.id, action.name),
        ],
        activeId: action.id,
      };

    case 'select':
      return {
        ...state,
        activeId: action.id,
      };

    case 'remove': {
      if (state.counters.length === 1) {
        return state;
      }

      const counters = state.counters.filter(
        c => c.id !== action.id
      );

      return {
        ...state,
        counters,
        activeId:
          state.activeId === action.id
            ? counters[0].id
            : state.activeId,
      };
    }

    default:
      return {
        ...state,
        counters: state.counters.map(counter =>
          counter.id === state.activeId
            ? updateCounter(counter, action)
            : counter
        ),
      };
  }
}

export function useDashboard() {

  const [state, dispatch] = useReducer(
    reducer,
    undefined,
    loadDashboard
  );

  const activeCounter = state.counters.find(
    counter => counter.id === state.activeId
  ) ?? state.counters[0];

  // Automatically save dashboard data.

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
      );
    } catch {
      console.warn('Could not save dashboard');
    }
  }, [state]);

  // Keyboard shortcuts.

  useEffect(() => {

    function handleKeyboard(event: KeyboardEvent) {

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
          target.isContentEditable
        )
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      if (event.ctrlKey || event.metaKey) {

        if (key === 'z') {
          event.preventDefault();

          dispatch({
            type: event.shiftKey ? 'redo' : 'undo',
          });
        }

        if (key === 'y') {
          event.preventDefault();
          dispatch({ type: 'redo' });
        }

        return;
      }

      if (event.altKey) return;

      if (key === '+' || key === '=') {
        dispatch({ type: 'increase' });
      }

      if (key === '-') {
        dispatch({ type: 'decrease' });
      }

      if (key === 'r') {
        dispatch({ type: 'reset' });
      }
    }

    window.addEventListener('keydown', handleKeyboard);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyboard
      );
    };

  }, []);

  return {
    state,
    dispatch,
    activeCounter,
  };
}