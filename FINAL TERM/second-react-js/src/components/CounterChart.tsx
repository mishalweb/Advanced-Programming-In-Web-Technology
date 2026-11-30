interface ChartProps {
  values: number[];
}

function CounterChart({ values }: ChartProps) {

  const data = values.slice(-30);

  const minimum = Math.min(...data);
  const maximum = Math.max(minimum + 1, ...data);

  function getX(index: number) {
    return 45 + (
      index * 510 /
      Math.max(1, data.length - 1)
    );
  }

  function getY(value: number) {
    return 170 - (
      (value - minimum) /
      (maximum - minimum)
    ) * 140;
  }

  const points = data.map(
    (value, index) =>
      `${getX(index)},${getY(value)}`
  ).join(' ');

  return (

    <div className="panel">

      <h3>Counter Analytics</h3>

      <p className="muted">
        Counter value over time
      </p>

      <svg
        viewBox="0 0 580 200"
        className="chart"
        role="img"
        aria-label="Counter activity line chart"
      >

        {[30, 65, 100, 135, 170].map(y => (

          <line
            key={y}
            x1="45"
            y1={y}
            x2="555"
            y2={y}
            stroke="currentColor"
            opacity="0.12"
          />

        ))}

        <text
          x="5"
          y="35"
          fill="currentColor"
          fontSize="12"
        >
          {maximum}
        </text>

        <text
          x="5"
          y="175"
          fill="currentColor"
          fontSize="12"
        >
          {minimum}
        </text>

        <polyline
          points={points}
          fill="none"
          stroke="#818cf8"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {data.map((value, index) => (

          <circle
            key={index}
            cx={getX(index)}
            cy={getY(value)}
            r="4"
            fill="#818cf8"
          >
            <title>{value}</title>
          </circle>

        ))}

      </svg>

      <p className="muted">
        Showing the latest {data.length} recorded values
      </p>

    </div>
  );
}

export default CounterChart;