This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Modify your app

# 📱 MyAppName – React Native Product App

A **React Native CLI** application built with **Redux Toolkit** that demonstrates real-world app architecture including API integration, product listing, product details, favorites, deep linking, loaders, and image fallback handling.

This project is suitable for **code review, interviews, assignments, and demos**.

---

## ✨ Features

- Product list fetched from remote API
- Product details screen
- Add / Remove favorites
- Favorites persisted using AsyncStorage
- Global loader while API data loads
- Image fallback (dummy image if product image fails)
- Bottom tab navigation with custom icons
- Deep linking support
- Clean Redux Toolkit architecture
- Works on Android & iOS

---

## 🧱 Tech Stack

| Category | Technology |
| Framework | React Native CLI |
| State Management | Redux Toolkit |
| Navigation | React Navigation |
| Persistence | AsyncStorage |
| Language | JavaScript |
| Platforms | Android, iOS |

---

## ⚙️ Prerequisites

Ensure the following are installed:

- Node.js (v18 or higher)
- npm or yarn
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS – macOS only)

