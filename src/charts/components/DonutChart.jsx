import React from 'react';
import { View } from 'react-native';
import Svg, {
  Circle,
  Text as SvgText,
} from 'react-native-svg';

const DEFAULT_COLORS = [
  '#6366F1',
  '#F59E0B',
  '#EF4444',
  '#10B981',
  '#8B5CF6',
];

const DonutChart = ({
  data = [],
  size = 200,
  strokeWidth = 24,
  colors = DEFAULT_COLORS,
}) => {
  const validData = data.filter(
    item => Number.isFinite(item.value) && item.value > 0,
  );

  const total = validData.reduce(
    (sum, item) => sum + item.value,
    0,
  );

  if (total === 0) {
    return null;
  }

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <View>
      <Svg width={size} height={size}>
        {validData.map((item, index) => {
          const segmentLength =
            (item.value / total) * circumference;

          const circle = (
            <Circle
              key={`${item.label}-${index}`}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={colors[index % colors.length]}
              strokeWidth={strokeWidth}
              strokeDasharray={`${segmentLength} ${circumference}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
              rotation={-90}
              origin={`${center}, ${center}`}
            />
          );

          offset += segmentLength;

          return circle;
        })}

        <SvgText
          x={center}
          y={center - 4}
          fontSize={24}
          fontWeight="bold"
          fill="#111827"
          textAnchor="middle"
        >
          {total}
        </SvgText>

        <SvgText
          x={center}
          y={center + 18}
          fontSize={11}
          fill="#6B7280"
          textAnchor="middle"
        >
          Total
        </SvgText>
      </Svg>
    </View>
  );
};

export default DonutChart;