import { Platform } from 'react-native';
import NativeOrientationDirector from './NativeOrientationDirector';
import type { HumanReadableOrientationsResource } from './types/HumanReadableOrientationsResource.type';
import { Orientation } from './types/Orientation.enum';
import { AutoRotation } from './types/AutoRotation.enum';
import { OrientationType } from './types/OrientationType.enum';
import type { OrientationEvent } from './types/OrientationEvent.interface';
import type { LockableOrientation } from './types/LockableOrientation.type';
import type { LockedEvent } from './types/LockedEvent.interface';
import type { DisplayChangedEvent } from './types/DisplayChangedEvent.interface';
import type { HumanReadableAutoRotationsResource } from './types/HumanReadableAutoRotationsResource.type';
import EventEmitter from './EventEmitter';

class RNOrientationDirector {
  private static _humanReadableOrientationsResource: HumanReadableOrientationsResource =
    {
      [Orientation.unknown]: 'Unknown',
      [Orientation.portrait]: 'Portrait',
      [Orientation.portraitUpsideDown]: 'Portrait Upside Down',
      [Orientation.landscapeLeft]: 'Landscape Left',
      [Orientation.landscapeRight]: 'Landscape Right',
      [Orientation.landscape]: 'Landscape',
      [Orientation.faceUp]: 'Face Up',
      [Orientation.faceDown]: 'Face Down',
    };

  private static _humanReadableAutoRotationsResource: HumanReadableAutoRotationsResource =
    {
      [AutoRotation.unknown]: 'Unknown',
      [AutoRotation.enabled]: 'Enabled',
      [AutoRotation.disabled]: 'Disabled',
    };

  setHumanReadableOrientations(resource: HumanReadableOrientationsResource) {
    RNOrientationDirector._humanReadableOrientationsResource = resource;
  }

  setHumanReadableAutoRotations(resource: HumanReadableAutoRotationsResource) {
    RNOrientationDirector._humanReadableAutoRotationsResource = resource;
  }

  static getInterfaceOrientation(): Promise<Orientation> {
    return NativeOrientationDirector.getInterfaceOrientation();
  }

  static getDeviceOrientation(): Promise<Orientation> {
    return NativeOrientationDirector.getDeviceOrientation();
  }

  /**
   * Please be aware that device orientation is not the
   * same as interface orientation.
   *
   * Specifically, landscape left and right are inverted:
   *
   * - landscapeLeft in device orientation is landscapeRight in interface orientation
   * - landscapeRight in device orientation is landscapeLeft in interface orientation
   *
   * This is a behavior of the native API.
   *
   * When you pass an orientation value, do provide orientationType
   * as well if the orientation value is not an interface orientation.
   * Example: when using listenForDeviceOrientationChanges.
   *
   * @param orientation any lockable orientation enum value
   * @param orientationType any orientation type enum value
   */
  static lockTo(
    orientation: LockableOrientation,
    orientationType: OrientationType = OrientationType.interface
  ) {
    if (orientationType === OrientationType.interface) {
      NativeOrientationDirector.lockTo(orientation);
      return;
    }

    if (orientation === Orientation.landscapeLeft) {
      NativeOrientationDirector.lockTo(Orientation.landscapeRight);
      return;
    }

    if (orientation === Orientation.landscapeRight) {
      NativeOrientationDirector.lockTo(Orientation.landscapeLeft);
      return;
    }

    NativeOrientationDirector.lockTo(orientation);
  }

  static unlock() {
    NativeOrientationDirector.unlock();
  }

  static isLocked() {
    return NativeOrientationDirector.isLocked();
  }

  static isAutoRotationEnabled() {
    if (Platform.OS !== 'android') {
      return AutoRotation.unknown;
    }
    return NativeOrientationDirector.isAutoRotationEnabled()
      ? AutoRotation.enabled
      : AutoRotation.disabled;
  }

  static resetSupportedInterfaceOrientations() {
    NativeOrientationDirector.resetSupportedInterfaceOrientations();
  }

  static listenForDeviceOrientationChanges(
    callback: (orientation: OrientationEvent) => void
  ) {
    return EventEmitter.addDeviceOrientationDidChangeListener(callback);
  }

  static listenForInterfaceOrientationChanges(
    callback: (orientation: OrientationEvent) => void
  ) {
    return EventEmitter.addInterfaceOrientationDidChangeListener(callback);
  }

  static listenForLockChanges(callback: (event: LockedEvent) => void) {
    return EventEmitter.addLockDidChangeListener(callback);
  }

  /**
   * Triggers the provided callback each time the app moves to a different
   * physical display, e.g. when a foldable device is folded or unfolded.
   * It is not triggered by rotations or by window resizes (split view, multi-window).
   *
   * @param callback invoked with the new display size
   */
  static listenForDisplayChanges(
    callback: (event: DisplayChangedEvent) => void
  ) {
    return EventEmitter.addDisplayDidChangeListener(callback);
  }

  /**
   * Returns the size of the display the app is currently on, read
   * from the native side. Unlike `listenForDisplayChanges`, it reports
   * the display at the time of the call, e.g. when the app launches
   * on an already unfolded foldable device.
   *
   * @returns the display size, in points (iOS) / dp (Android)
   */
  static getCurrentDisplay(): Promise<DisplayChangedEvent> {
    return NativeOrientationDirector.getCurrentDisplay();
  }

  static convertOrientationToHumanReadableString(orientation: Orientation) {
    return RNOrientationDirector._humanReadableOrientationsResource[
      orientation
    ];
  }

  static convertAutoRotationToHumanReadableString(autoRotation: AutoRotation) {
    return RNOrientationDirector._humanReadableAutoRotationsResource[
      autoRotation
    ];
  }

  /**
   * This method checks if the given orientation is lockable
   * by interface perspective.
   *
   * All orientations are lockable except for unknown, faceUp
   * and faceDown.
   *
   * This method is useful when you want to lock the interface
   * orientation from a given device orientation.
   *
   * Example: with listenForDeviceOrientationChanges
   *
   * @param orientation any orientation enum value
   * @returns true if the orientation is lockable
   */
  static isLockableOrientation(
    orientation: Orientation
  ): orientation is LockableOrientation {
    return !(
      orientation === Orientation.unknown ||
      orientation === Orientation.faceUp ||
      orientation === Orientation.faceDown
    );
  }
}

export default RNOrientationDirector;
