![NPM Version](https://img.shields.io/npm/v/react-native-orientation-director)

---

# react-native-orientation-director

A React Native library that allows you to listen to orientation changes, lock interface orientation
to a selected one and get current orientation.
Written in Kotlin, Swift and Typescript.

Kindly note that this library only supports the new architecture since v3.0.0, if you are looking for a version that
supports the old architecture, please check older versions.

This library takes inspiration from and builds upon the following amazing alternatives:

1. [react-native-orientation-locker](https://github.com/wonday/react-native-orientation-locker)
2. [react-native-orientation-handler](https://github.com/KroosX4V/react-native-orientation-manager)

## Features

- [x] Get the current orientation of the device
- [x] Get the current orientation of the interface
- [x] Get the current interface orientation status (locked or unlocked)
- [x] Listen to device orientation changes
- [x] Listen to interface orientation changes
- [x] Listen to interface orientation status changes
- [x] Lock the interface orientation to a specific orientation
- [x] Unlock the interface orientation
- [x] Reset supported interface orientations to settings
- [x] Check if autorotation is enabled (Android only)

## Installation

### React Native Bare

You can install the package via npm or yarn:

```sh
npm install react-native-orientation-director
```

```sh
yarn add react-native-orientation-director
```

Don't forget to run pod-install.

### Expo

You can install the package like any other Expo package, using the following command:

```sh
npx expo install react-native-orientation-director
```

## Setup

### Expo

Simply add the library plugin to your `app.json` file:

```json
{
  "expo": {
    "plugins": [
      "react-native-orientation-director"
    ]
  }
}
```

This way, Expo will handle the native setup for you during `prebuild`.

> Note: only SDK 50 and above are supported, the plugin is configured to handle only the kotlin template.

### Bare

#### Android

This library uses a custom broadcast receiver to handle the manual orientation changes: when the user disables the
autorotation feature and the system prompts the user to rotate the device, the library will listen to the broadcast
sent by the MainActivity and update the interface orientation accordingly.

To allow the library to listen to the broadcast, you need to override the `onConfigurationChanged` method in MainActivity.kt as shown below:

```kotlin
// ...

import android.content.Intent
import android.content.res.Configuration
import com.orientationdirector.implementation.ConfigurationChangedBroadcastReceiver

class MainActivity : ReactActivity() {

  // ...

  override fun onConfigurationChanged(newConfig: Configuration) {
      super.onConfigurationChanged(newConfig)

      val orientationDirectorCustomAction =
        "${packageName}.${ConfigurationChangedBroadcastReceiver.CUSTOM_INTENT_ACTION}"

      val intent =
        Intent(orientationDirectorCustomAction).apply {
          putExtra("newConfig", newConfig)
          setPackage(packageName)
        }

      this.sendBroadcast(intent)
  }
}
```

Nothing else is required for Android.

#### iOS

To properly handle interface orientation changes in iOS, you need to update your AppDelegate file. Follow the instructions
below to set it up:

In your AppDelegate.swift file, implement the supportedInterfaceOrientationsFor method as follows:

```swift

import OrientationDirector

func application(_ application: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
  return SharedOrientationDirectorImpl.shared.supportedInterfaceOrientations
}

```

Starting from iOS 27, `application(_:supportedInterfaceOrientationsFor:)` is deprecated in favor of
`UIWindowSceneDelegate.supportedInterfaceOrientations(for:)`. The AppDelegate method above still works, but if your
app adopts the UIScene lifecycle and you build with the iOS 27 SDK, you can implement the new method in your
SceneDelegate instead:

```swift

import OrientationDirector

func supportedInterfaceOrientations(for windowScene: UIWindowScene) -> UIInterfaceOrientationMask {
  return SharedOrientationDirectorImpl.shared.supportedInterfaceOrientations
}

```

If you need help, you can check the example project.

## Usage

This library exports a class called: [RNOrientationDirector](https://github.com/gladiuscode/react-native-orientation-director/blob/main/src/RNOrientationDirector.ts) that exposes the following methods:

| Method                                   | Description                                                                       |
|------------------------------------------|-----------------------------------------------------------------------------------|
| getInterfaceOrientation                  | Returns the last interface orientation                                            |
| getDeviceOrientation                     | Returns the last device orientation                                               |
| lockTo                                   | Locks the interface to a specific orientation (some restrictions, see below)      |
| unlock                                   | Unlock the interface                                                              |
| isLocked                                 | Returns the current interface orientation status (locked / unlocked)              |
| isAutoRotationEnabled                    | (Android Only) Returns if auto rotation is enabled                                |
| listenForDeviceOrientationChanges        | Triggers a provided callback each time the device orientation changes             |
| listenForInterfaceOrientationChanges     | Triggers a provided callback each time the interface orientation changes          |
| listenForLockChanges                     | Triggers a provided callback each time the interface orientation status changes   |
| listenForDisplayChanges                  | Triggers a provided callback each time the app moves to a different display       |
| convertOrientationToHumanReadableString  | Returns a human readable string based on the given orientation                    |
| convertAutoRotationToHumanReadableString | Returns a human readable string based on the given auto rotation                  |
| setHumanReadableOrientations             | Sets the mapping needed to convert orientation values to human readable strings   |
| setHumanReadableAutoRotations            | Sets the mapping needed to convert auto rotation values to human readable strings |
| resetSupportedInterfaceOrientations      | Resets the supported interface orientations to settings                           |
| isLockableOrientation                    | Determines if orientation is lockable                                             |

In addition, the library exposes the following hooks:

| Hook                                                                                                                                                            | Description                                                             |
|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------|
| [useInterfaceOrientation](https://github.com/gladiuscode/react-native-orientation-director/blob/main/src/hooks/useInterfaceOrientation.hook.ts)                 | Returns the current interface orientation and listens to changes        |
| [useDeviceOrientation](https://github.com/gladiuscode/react-native-orientation-director/blob/main/src/hooks/useDeviceOrientation.hook.ts)                       | Returns the current device orientation and listens to changes           |
| [useIsInterfaceOrientationLocked](https://github.com/gladiuscode/react-native-orientation-director/blob/main/src/hooks/useIsInterfaceOrientationLocked.hook.ts) | Returns the current interface orientation status and listens to changes |
| [useDisplay](https://github.com/gladiuscode/react-native-orientation-director/blob/main/src/hooks/useDisplay.hook.ts) | Returns the size of the current display and listens to display changes |

Head over to the [example project](example) to see how to use the library.

### Warning

Please be aware that there is a subtle difference between the device orientation
and the interface orientation.

When you device is either in landscape left or right orientation, your interface
is inverted, this is why lockTo method needs a second parameter to discriminate
which type of orientation your are supplying.

To match developers expectations, if you supply a device orientation and
OrientationType.device, lockTo switches landscapeRight with left and vice versa
to property align the interface orientation.

This behavior comes from the native API, you can find more information in their
documentation:

1. [iOS - UIInterfaceOrientation](https://developer.apple.com/documentation/uikit/uiinterfaceorientation)
2. [iOS - UIDeviceOrientation](https://developer.apple.com/documentation/uikit/uideviceorientation)
3. [Android - getRotation](<https://developer.android.com/reference/android/view/Display#getRotation()>)

### iOS

Starting from iOS 16, the interface orientation is read from the window scene geometry, which reflects what the
system actually displays. As a consequence, after calling `lockTo` or `resetSupportedInterfaceOrientations` the new
interface orientation is delivered through the listeners (and hooks) as soon as the system applies it, instead of
being assumed right away.

#### Foldable devices (iPhone Duo)

On foldable devices the app moves between the outer and the inner display when the device is folded or unfolded:

1. The interface orientation is updated on fold / unfold, even though the device itself is not rotated;
2. The device orientation is the one reported by iOS (`UIDevice.orientation`), which is relative to the device body
   and does not change on fold / unfold. The iPhone Duo inner display is mounted rotated by 90° relative to the
   body, so an unfolded device can report a `portrait` device orientation together with a landscape interface
   orientation, exactly like a native app would read them;
3. The inner display is a resizable environment: iOS treats the supported interface orientations as a preference and
   ignores them there. This means that `lockTo` has no effect on the inner display, while it keeps working on the
   outer one. `isLocked` still reports whether a lock has been requested, and the interface orientation always
   reports the orientation actually displayed.

To be notified when the app moves to another display (e.g. fold / unfold), use `listenForDisplayChanges`: the
orientation values alone might not change in that case. The initial display size of `useDisplay` is read from native
via `getCurrentDisplay`, so an app launched on an already unfolded device reports the inner display right away.

### Android

Since on Android we need to deal with sensors and their usage, it is worth noting that the device orientation computation works
differently than on iOS, mainly in the following ways:

1. Upon start up, all required sensors are enabled just for the initial device orientation computation, then they are disabled;
2. Each time a new device orientation listener is added, all required sensors are enabled if disabled;
3. After the last device orientation listener is removed, all required sensors are disabled;

This behavior allows us to follow Google's best practices related to the Sensors Framework. More [here](https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview#sensors-practices).

#### Large Screen Devices

On Android 16+ (API level 36), devices with a width >= 600dp will ignore calls to lock orientation with only some exceptions such as for games - more info in the [adaptive apps guide](https://developer.android.com/develop/adaptive-apps/guides/app-orientation-aspect-ratio-resizability)
and [Android 16 behavior changes](https://developer.android.com/about/versions/16/behavior-changes-16#ignore-orientation).

A **temporary** workaround for **Android 16 only** specifically is to enable the `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY` property - this property is ignored in Android 17+ (API Level 37).
This is primarily to encourage adaptive layouts.

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
