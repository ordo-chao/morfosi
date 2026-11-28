import React from 'react';
import { View } from 'react-native';
import Svg, {
  Line,
  Circle,
  Polyline,
  Text as SvgText,
} from 'react-native-svg';

const LineChart = ({
  data = [],
  width = 320,
  height = 200,
  lineColor = '#6366F1',
  showLabels = true,
}) => {
  if (!data.length) {
    return null;
  }

  const padding = 30;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const values = data.map(item => item.value);
  const minValue = Math.min(0, ...values);
  const maxValue = Math.max(0, ...values);
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x =
      padding +
      (data.length === 1
        ? chartWidth / 2
        : (index / (data.length - 1)) * chartWidth);

    const y =
      padding +
      chartHeight -
      ((item.value - minValue) / range) * chartHeight;

    return {
      x,
      y,
      label: item.label,
      value: item.value,
    };
  });

  const polylinePoints = points
    .map(point => `${point.x},${point.y}`)
    .join(' ');

  return (
    <View>
      <Svg width={width} height={height}>
        <Line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#D1D5DB"
          strokeWidth={1}
        />

        <Polyline
          points={polylinePoints}
          fill="none"
          stroke={lineColor}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <React.Fragment key={`${point.label}-${index}`}>
            <Circle
              cx={point.x}
              cy={point.y}
              r={4}
              fill={lineColor}
            />

            {showLabels && (
              <SvgText
                x={point.x}
                y={height - 8}
                fontSize={10}
                fill="#6B7280"
                textAnchor="middle"
              >
                {point.label}
              </SvgText>
            )}
          </React.Fragment>
        ))}
      </Svg>
    </View>
  );
};

export default LineChart;