import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFadeIn } from '../hooks/useFadeIn';

const FadeInView = ({
  children,
  style,
  duration = 500,
  delay = 0,
}) => {
  const animatedStyle = useFadeIn({
    duration,
    delay,
  });

  return (
    <Animated.View style={[animatedStyle, style]}>
      {children}
    </Animated.View>
  );
};

export default FadeInView;