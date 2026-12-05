import React from 'react';
import { Dimensions } from 'react-native';
import RNOrientationDirector from '../RNOrientationDirector';
import type { DisplayChangedEvent } from '../types/DisplayChangedEvent.interface';

/**
 * Hook that returns the size of the display the app is on.
 * It starts from the JS screen size as a synchronous fallback, then reads the
 * current display from native, and listens for display changes
 * (e.g. fold / unfold on foldable devices), updating the state accordingly.
 *
 * The size is the one reported when the display last changed: rotations
 * and window resizes do not update it.
 */
const useDisplay = () => {
  const [display, setDisplay] = React.useState<DisplayChangedEvent>(() => {
    const { width, height } = Dimensions.get('screen');
    return { width, height };
  });

  // A change event is newer than the value read on mount, so it wins
  const hasReceivedChange = React.useRef(false);

  React.useEffect(() => {
    let isMounted = true;

    const readCurrentDisplay = async () => {
      try {
        const current = await RNOrientationDirector.getCurrentDisplay();
        if (!isMounted || hasReceivedChange.current) {
          return;
        }
        setDisplay({ width: current.width, height: current.height });
      } catch {
        // Keep the JS screen size fallback
      }
    };

    readCurrentDisplay();

    return () => {
      isMounted = false;
    };
  }, []);

  React.useEffect(() => {
    const subscription = RNOrientationDirector.listenForDisplayChanges(
      (event) => {
        hasReceivedChange.current = true;
        setDisplay({ width: event.width, height: event.height });
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return display;
};

export default useDisplay;
