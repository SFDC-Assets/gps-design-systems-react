import { useState } from 'react';

export interface DataPoint {
  label: string;
  value?: number;
  data?: Array<{ x: string | number; y: number }>;
}

export interface DataChartProps {
  title: string;
  data: DataPoint[];
  loading?: boolean;
  showTable?: boolean;
  onDataPointClick?: (point: DataPoint) => void;
  className?: string;
}

function BaseChart({ title, data, loading, onDataPointClick, className, chartType }: Omit<DataChartProps, 'showTable'> & { chartType: string }) {
  const [tableVisible, setTableVisible] = useState(false);

  if (loading) {
    return (
      <div className={['usa-data-chart', className].filter(Boolean).join(' ')}>
        <div className="usa-data-chart__skeleton" aria-busy="true">Loading…</div>
      </div>
    );
  }

  return (
    <div className={['usa-data-chart', className].filter(Boolean).join(' ')}>
      <h3 className="usa-data-chart__title">{title}</h3>
      {data.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={`${chartType}: ${title}`}
            className="usa-data-chart__svg"
            viewBox="0 0 400 200"
          >
            {data.map((point, i) => {
              const v = point.value ?? (point.data?.[0]?.y ?? 0);
              return (
                <rect
                  key={i}
                  x={i * 50}
                  y={200 - v}
                  width={40}
                  height={v}
                  className="recharts-bar-rectangle"
                  onClick={() => onDataPointClick?.(point)}
                />
              );
            })}
          </svg>

          <button
            type="button"
            className="usa-button usa-button--unstyled usa-data-chart__table-toggle"
            aria-expanded={tableVisible}
            onClick={() => setTableVisible((v) => !v)}
          >
            {tableVisible ? 'Hide data table' : 'Show data table'}
          </button>

          {tableVisible && (
            <table className="usa-table">
              <caption>{title}</caption>
              <thead>
                <tr><th>Label</th><th>Value</th></tr>
              </thead>
              <tbody>
                {data.map((point, i) => (
                  <tr key={i}><td>{point.label}</td><td>{point.value ?? point.data?.[0]?.y ?? 0}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}

export function BarChart(props: DataChartProps) {
  return <BaseChart {...props} chartType="Bar chart" />;
}

export function LineChart(props: DataChartProps) {
  return <BaseChart {...props} chartType="Line chart" />;
}

export function PieChart(props: DataChartProps) {
  return <BaseChart {...props} chartType="Pie chart" />;
}
