import React from 'react';
import { View } from 'react-native';
import Svg, {
  Rect,
  Line,
  Text as SvgText,
} from 'react-native-svg';

const BarChart = ({
  data = [],
  width = 320,
  height = 220,
  barColor = '#6366F1',
}) => {
  if (!data.length) {
    return null;
  }

  const padding = 30;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxValue = Math.max(
    1,
    ...data.map(item => item.value),
  );

  const gap = 10;
  const barWidth =
    (chartWidth - gap * (data.length - 1)) / data.length;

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

        {data.map((item, index) => {
          const barHeight =
            (item.value / maxValue) * chartHeight;

          const x =
            padding + index * (barWidth + gap);

          const y =
            height - padding - barHeight;

          return (
            <React.Fragment key={`${item.label}-${index}`}>
              <Rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={5}
                fill={barColor}
              />

              <SvgText
                x={x + barWidth / 2}
                y={height - 8}
                fontSize={10}
                fill="#6B7280"
                textAnchor="middle"
              >
                {item.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};

export default BarChart;