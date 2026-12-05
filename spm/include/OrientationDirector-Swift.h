// Hand-written stand-in for the generated OrientationDirector-Swift.h, which SwiftPM does not
// expose to Objective-C targets (https://github.com/swiftlang/swift-package-manager/issues/7099).
// The objc_runtime_name values are the Swift-mangled class names (module name OrientationDirector).
// Keep it in sync with the @objc API in ios/*.swift and ios/implementation/*.swift.
// CocoaPods builds never see this file: it lives outside ios/, and the podspec only globs ios/.
#pragma once

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>

typedef NS_ENUM(NSInteger, Orientation) {
  OrientationUNKNOWN,
  OrientationPORTRAIT,
  OrientationLANDSCAPE_RIGHT,
  OrientationPORTRAIT_UPSIDE_DOWN,
  OrientationLANDSCAPE_LEFT,
  OrientationLANDSCAPE,
  OrientationFACE_UP,
  OrientationFACE_DOWN,
};

__attribute__((objc_runtime_name("_TtP19OrientationDirector31OrientationEventEmitterDelegate_")))
@protocol OrientationEventEmitterDelegate <NSObject>
- (void)emitOnLockChangedWithParams:(NSDictionary *_Nonnull)params;
- (void)emitDeviceOrientationChangedWithParams:(NSDictionary *_Nonnull)params;
- (void)emitInterfaceOrientationChangedWithParams:(NSDictionary *_Nonnull)params;
- (void)emitDisplayChangedWithParams:(NSDictionary *_Nonnull)params;
@end

__attribute__((objc_runtime_name("_TtC19OrientationDirector23OrientationDirectorImpl")))
@interface OrientationDirectorImpl : NSObject
@property (nonatomic) UIInterfaceOrientationMask supportedInterfaceOrientations;
- (nonnull instancetype)init;
- (void)setEventManagerWithDelegate:(id<OrientationEventEmitterDelegate> _Nonnull)delegate;
- (enum Orientation)getInterfaceOrientation;
- (enum Orientation)getDeviceOrientation;
- (BOOL)getIsLocked;
- (void)lockToJsValue:(NSNumber *_Nonnull)jsValue;
- (void)unlock;
- (void)resetSupportedInterfaceOrientations;
@end

__attribute__((objc_runtime_name("_TtC19OrientationDirector29SharedOrientationDirectorImpl")))
@interface SharedOrientationDirectorImpl : NSObject
@property (nonatomic, class, readonly, strong) OrientationDirectorImpl *_Nonnull shared;
@end
