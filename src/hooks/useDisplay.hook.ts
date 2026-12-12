import React from 'react';
import { Dimensions } from 'react-native';
import RNOrientationDirector from '../RNOrientationDirector';
import EventEmitter from '../EventEmitter';
import type { DisplayChangedEvent } from '../types/DisplayChangedEvent.interface';

/**
 * Hook that returns the size of the display the app is on.
 * It starts from the JS screen size as a synchronous fallback, then reads the
 * current display from native, and keeps it up to date: it listens for display
 * changes (e.g. fold / unfold on foldable devices) and for interface
 * orientation changes (rotations), re-reading the display from native on each
 * of them.
 */
const useDisplay = () => {
  const [display, setDisplay] = React.useState<DisplayChangedEvent>(() => {
    const { width, height } = Dimensions.get('screen');
    return { width, height };
  });

  const isMounted = React.useRef(false);
  const latestRequestId = React.useRef(0);

  // Only the latest read is applied, as it is the most recent state
  const readCurrentDisplay = React.useCallback(async () => {
    const requestId = ++latestRequestId.current;

    try {
      const current = await RNOrientationDirector.getCurrentDisplay();
      if (!isMounted.current || requestId !== latestRequestId.current) {
        return;
      }
      setDisplay({ width: current.width, height: current.height });
    } catch {
      // Keep the previous display size
    }
  }, []);

  React.useEffect(() => {
    isMounted.current = true;
    readCurrentDisplay();

    return () => {
      isMounted.current = false;
    };
  }, [readCurrentDisplay]);

  React.useEffect(() => {
    // The display change event carries the size of the display, not of its
    // current orientation: native is read again to get the latter.
    const displaySubscription = RNOrientationDirector.listenForDisplayChanges(
      (event) => {
        setDisplay({ width: event.width, height: event.height });
        readCurrentDisplay();
      }
    );
    const orientationSubscription =
      RNOrientationDirector.listenForInterfaceOrientationChanges(() => {
        readCurrentDisplay();
      });

    // Fires after the new geometry is applied, which orientation events can't
    // guarantee (e.g. when the orientation is locked). Android only.
    const sizeSubscription = EventEmitter.addDisplaySizeDidChangeListener(
      (event) => {
        // Discard reads started before this event: they may hold older metrics
        latestRequestId.current++;
        setDisplay({ width: event.width, height: event.height });
      }
    );

    return () => {
      displaySubscription.remove();
      orientationSubscription.remove();
      sizeSubscription.remove();
    };
  }, [readCurrentDisplay]);

  return display;
};

export default useDisplay;
