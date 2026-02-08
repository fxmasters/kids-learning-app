# Mobile Deployment Guide - 3D Kids Learning App

## Overview

This guide provides step-by-step instructions for packaging and deploying the 3D Kids Learning App as an Android APK and iOS app.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Web Build Optimization](#web-build-optimization)
3. [Android APK Deployment](#android-apk-deployment)
4. [iOS App Deployment](#ios-app-deployment)
5. [Testing](#testing)
6. [Store Submission](#store-submission)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Tools

- **Node.js** (v18+)
- **npm** or **pnpm** (v10+)
- **Android Studio** (for APK generation)
- **Xcode** (for iOS, macOS only)
- **Capacitor CLI** (for mobile wrapping)

### Installation

```bash
# Install Capacitor globally
npm install -g @capacitor/cli

# Install required packages in project
cd /home/ubuntu/kids-learning-app
pnpm install
pnpm add @capacitor/core @capacitor/android @capacitor/ios
```

---

## Web Build Optimization

### 1. Build for Production

```bash
# Navigate to project directory
cd /home/ubuntu/kids-learning-app

# Build the web app
pnpm build

# Output will be in: dist/ directory
```

### 2. Optimize Build Size

```bash
# Check bundle size
pnpm build --analyze

# Tips for optimization:
# - Remove unused dependencies
# - Enable gzip compression
# - Lazy load routes
# - Optimize images (use WebP format)
```

### 3. Test Production Build Locally

```bash
# Preview production build
pnpm preview

# Open browser and test all features
# Check: https://localhost:4173
```

---

## Android APK Deployment

### Step 1: Initialize Capacitor

```bash
# Initialize Capacitor for Android
npx cap init "Kids Learning" "com.kidlearning.app"

# This creates:
# - capacitor.config.ts
# - android/ directory
# - ios/ directory
```

### Step 2: Configure Capacitor

Edit `capacitor.config.ts`:

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kidlearning.app',
  appName: 'Kids Learning',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
    Geolocation: {
      permissions: ['location']
    },
    DeviceMotion: {
      permissions: ['motion']
    }
  }
};

export default config;
```

### Step 3: Add Android Platform

```bash
# Add Android platform
npx cap add android

# Update Android files
npx cap sync android

# Copy web assets to Android
npx cap copy android
```

### Step 4: Generate Signing Key

```bash
# Generate keystore for signing
keytool -genkey -v -keystore kids-learning.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias kids-learning-key

# When prompted, enter:
# - Keystore password: [create strong password]
# - Key password: [same as keystore]
# - First and last name: Your Name
# - Organization: Your Company
# - City: Your City
# - State: Your State
# - Country: Your Country Code (e.g., US)
```

### Step 5: Build APK

#### Option A: Using Android Studio

```bash
# Open Android project in Android Studio
npx cap open android

# In Android Studio:
# 1. Go to Build → Generate Signed Bundle / APK
# 2. Select APK
# 3. Choose the keystore created above
# 4. Select Release build type
# 5. Click Generate
```

#### Option B: Using Command Line

```bash
# Navigate to Android directory
cd android

# Build release APK
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

### Step 6: Sign APK

```bash
# If using command line build, sign the APK
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore kids-learning.keystore \
  android/app/build/outputs/apk/release/app-release-unsigned.apk \
  kids-learning-key

# Verify signature
jarsigner -verify -verbose -certs \
  android/app/build/outputs/apk/release/app-release.apk
```

### Step 7: Optimize APK Size

```bash
# Use zipalign to optimize APK
zipalign -v 4 app-release.apk app-release-aligned.apk

# This reduces size by ~5-10%
```

---

## iOS App Deployment

### Step 1: Configure iOS

```bash
# Add iOS platform
npx cap add ios

# Update iOS files
npx cap sync ios

# Copy web assets to iOS
npx cap copy ios
```

### Step 2: Open Xcode Project

```bash
# Open iOS project in Xcode
npx cap open ios

# Or manually:
open ios/App/App.xcworkspace
```

### Step 3: Configure App Settings

In Xcode:

1. Select "App" in Project Navigator
2. Go to "Build Settings"
3. Configure:
   - **Product Name**: Kids Learning
   - **Bundle Identifier**: com.kidlearning.app
   - **Version**: 1.0.0
   - **Build**: 1

### Step 4: Set Up Signing

1. Select "App" in Project Navigator
2. Go to "Signing & Capabilities"
3. Select Team (your Apple Developer account)
4. Xcode will automatically manage signing

### Step 5: Build for Archive

```bash
# In Xcode:
# 1. Select "Generic iOS Device" in device selector
# 2. Go to Product → Archive
# 3. Wait for build to complete
```

### Step 6: Export for App Store

1. In Organizer window, select latest archive
2. Click "Distribute App"
3. Select "App Store Connect"
4. Follow prompts to export

---

## Testing

### Pre-Deployment Testing

```bash
# Test on Android emulator
npx cap run android

# Test on iOS simulator
npx cap run ios

# Test on physical device
# Connect device and run above commands
```

### Testing Checklist

- [ ] All pages load correctly
- [ ] Gyroscope parallax works on device
- [ ] Audio plays properly
- [ ] Quizzes and flashcards function
- [ ] Progress tracking works
- [ ] Navigation is smooth
- [ ] No console errors
- [ ] Responsive design on different screen sizes
- [ ] Battery consumption is reasonable
- [ ] App doesn't crash during extended use

### Performance Testing

```bash
# Check app performance
# - Use Chrome DevTools for web version
# - Use Android Profiler for APK
# - Use Xcode Instruments for iOS

# Key metrics to monitor:
# - Memory usage: < 100MB
# - CPU usage: < 30%
# - Frame rate: 60 FPS
# - Battery drain: < 5% per hour
```

---

## Store Submission

### Google Play Store

#### 1. Create Developer Account

- Visit [Google Play Console](https://play.google.com/console)
- Pay $25 one-time registration fee
- Complete merchant profile

#### 2. Create App

1. Click "Create app"
2. Enter app name: "Kids Learning"
3. Select category: "Education"
4. Fill in app description

#### 3. Prepare Store Listing

```
App Title: Kids Learning - Alphabets, Fruits & Animals
Short Description: Learn alphabets, fruits, and animals through fun interactive games!

Full Description:
🎮 3D Kids Learning App - The Ultimate Educational Experience!

Learn through interactive games:
✨ 26 Alphabet Animals - Learn letters with cute animal friends
🍎 20+ Fruits - Discover fruit names and facts
🦁 20+ Animals - Explore the animal kingdom
❓ Interactive Quizzes - Test your knowledge
📇 Flashcards - Master new skills
🎤 Voice Guidance - Hear correct pronunciation
📊 Progress Tracking - Monitor learning progress
🏆 Achievements - Unlock badges and rewards

Features:
- Gyroscope parallax effects for immersive experience
- Beautiful 3D graphics and animations
- Sound effects and voiceovers
- Offline learning capability
- No ads - 100% educational content
- Parent-friendly interface

Perfect for:
- Preschoolers (3-5 years)
- Kindergarten (5-7 years)
- Early learners (7-10 years)

Privacy:
- No personal data collection
- No ads or in-app purchases
- Safe for children

Category: Education
Content Rating: Everyone
```

#### 4. Upload APK

1. Go to "Testing" → "Internal testing"
2. Create release
3. Upload APK file
4. Add release notes

#### 5. Test with Internal Testers

- Add test users (Google accounts)
- Share internal testing link
- Gather feedback

#### 6. Submit for Review

1. Complete all required fields
2. Upload screenshots (5)
3. Upload feature graphic (1024x500)
4. Review content rating questionnaire
5. Click "Submit for review"

#### 7. Monitor Review Status

- Review typically takes 2-4 hours
- Check email for approval/rejection
- Address any issues if rejected

### Apple App Store

#### 1. Create Developer Account

- Visit [Apple Developer](https://developer.apple.com)
- Pay $99 annual fee
- Complete enrollment

#### 2. Create App ID

1. Go to Certificates, Identifiers & Profiles
2. Create new App ID: `com.kidlearning.app`
3. Enable required capabilities (Device Motion)

#### 3. Prepare Store Listing

Use same description as Google Play Store

#### 4. Submit for Review

1. In App Store Connect, create new version
2. Upload build from Xcode
3. Fill in app information
4. Add screenshots and preview
5. Set pricing (Free)
6. Submit for review

#### 5. Monitor Review Status

- Review typically takes 24-48 hours
- Check email for approval/rejection
- Address any issues if rejected

---

## Troubleshooting

### Common Issues

#### APK Won't Install

**Problem**: "App not installed" error

**Solutions**:
```bash
# 1. Check Android version compatibility
# Minimum: Android 7.0 (API 24)

# 2. Verify APK is signed correctly
jarsigner -verify app-release.apk

# 3. Uninstall previous version
adb uninstall com.kidlearning.app

# 4. Clear cache
adb shell pm clear com.kidlearning.app

# 5. Reinstall
adb install app-release.apk
```

#### App Crashes on Launch

**Problem**: App crashes immediately after opening

**Solutions**:
```bash
# 1. Check logs
adb logcat | grep "Kids Learning"

# 2. Verify all assets are included
# Check dist/ folder has all files

# 3. Rebuild and sync
pnpm build
npx cap sync android

# 4. Clear app cache
adb shell pm clear com.kidlearning.app
```

#### Gyroscope Not Working

**Problem**: Parallax effect doesn't work on device

**Solutions**:
```typescript
// Check device support
if ('DeviceOrientationEvent' in window) {
  console.log('Device orientation supported');
} else {
  console.log('Device orientation not supported');
}

// Request permission (iOS 13+)
if (typeof DeviceOrientationEvent !== 'undefined' && 
    typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
  (DeviceOrientationEvent as any).requestPermission()
    .then(permission => {
      if (permission === 'granted') {
        // Enable parallax
      }
    });
}
```

#### Audio Not Playing

**Problem**: Sound effects and voiceovers don't play

**Solutions**:
```bash
# 1. Check audio files are included in build
# Verify audio URLs are accessible

# 2. Check device volume
# Ensure device isn't muted

# 3. Check browser permissions
# Allow audio playback

# 4. Test with different audio formats
# Try MP3, WAV, OGG
```

#### High Battery Drain

**Problem**: App drains battery quickly

**Solutions**:
```typescript
// 1. Disable gyroscope when not needed
if (!isStartScreen) {
  stopListening(); // Stop gyroscope
}

// 2. Reduce animation frame rate
// Use requestIdleCallback instead of continuous updates

// 3. Optimize background music
// Stop music when app is backgrounded
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopBackgroundMusic();
  } else {
    playBackgroundMusic();
  }
});

// 4. Reduce parallax intensity
const parallaxOffset = useParallaxEffect(5); // Reduce from 20
```

#### Large App Size

**Problem**: APK is too large (> 100MB)

**Solutions**:
```bash
# 1. Remove unused dependencies
pnpm prune

# 2. Enable code splitting
# Vite automatically does this

# 3. Optimize images
# Use WebP format instead of PNG

# 4. Remove dev dependencies from build
pnpm build --prod

# 5. Use dynamic imports
import { lazy } from 'react';
const Home = lazy(() => import('./pages/Home'));
```

---

## Version Updates

### Publishing Updates

```bash
# 1. Update version in package.json
# "version": "1.0.1"

# 2. Rebuild
pnpm build

# 3. Sync with mobile platforms
npx cap sync

# 4. Build new APK/IPA
# Follow steps above

# 5. Submit to stores
# Google Play: Upload new APK
# App Store: Upload new build
```

### Release Notes Template

```
Version 1.0.1 - Bug Fixes & Improvements

What's New:
- Fixed gyroscope parallax on some devices
- Improved audio playback performance
- Enhanced UI responsiveness
- Fixed minor bugs

Bug Fixes:
- Fixed crash on Android 7.0
- Fixed audio delay in quizzes
- Fixed progress tracking issue

Performance:
- Reduced app size by 15%
- Improved battery life
- Faster loading times
```

---

## Best Practices

### Security

- [ ] Never commit signing keys to version control
- [ ] Use strong passwords for keystores
- [ ] Keep certificates updated
- [ ] Monitor for security vulnerabilities
- [ ] Use HTTPS for all API calls

### Performance

- [ ] Monitor app size (target: < 50MB)
- [ ] Test on low-end devices
- [ ] Optimize images and assets
- [ ] Use lazy loading for routes
- [ ] Profile memory usage

### User Experience

- [ ] Test on various screen sizes
- [ ] Ensure fast load times (< 3 seconds)
- [ ] Provide clear error messages
- [ ] Include helpful tutorials
- [ ] Gather user feedback

### Maintenance

- [ ] Regular security updates
- [ ] Monitor crash reports
- [ ] Update dependencies monthly
- [ ] Test on new OS versions
- [ ] Maintain changelog

---

## Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/docs)
- [iOS Developer Guide](https://developer.apple.com/documentation)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [App Store Connect Help](https://help.apple.com/app-store-connect)

---

## Support

For deployment issues:
1. Check this guide's troubleshooting section
2. Review Capacitor documentation
3. Check Android/iOS developer forums
4. Contact platform support

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready ✅
