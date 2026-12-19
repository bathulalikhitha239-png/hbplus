# HB+ Portal
React Native (Expo) app for Android, iOS and web. Google login is limited to `@hbplus.fit`.

**Live demo:** https://kaleidoscopic-seahorse-8124c2.netlify.app

## Screenshots
![Login](screenshots/login.png)
![Access restricted](screenshots/blocked.png)
![User dashboard](screenshots/dashboard-user.png)
![Admin dashboard](screenshots/dashboard-admin.png)
![Android](screenshots/android-blocked.png)

## Setup
1. Create the app, then copy this folder's contents into it (overwrite when asked):
   ```bash
   npx create-expo-app@latest hbplus --template blank-typescript
   cd hbplus
   npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants react-dom react-native-web @expo/metro-runtime firebase @react-native-async-storage/async-storage @react-native-google-signin/google-signin expo-dev-client
   npm pkg set main=expo-router/entry
   rm App.tsx index.ts
   ```
2. Firebase console: create a project, enable **Authentication > Google**, create a **Firestore** database, and publish `firestore.rules`.
3. Add a Web app, then `cp .env.example .env` and fill in the values. The web client ID is shown in the Google provider settings.
4. In `app.json`, under `expo`, add (use your own IDs):
   ```json
   "scheme": "hbplus",
   "android": { "package": "fit.hbplus.portal" },
   "ios": { "bundleIdentifier": "fit.hbplus.portal" },
   "plugins": ["expo-router", ["@react-native-google-signin/google-signin",
     { "iosUrlScheme": "com.googleusercontent.apps.YOUR_IOS_ID" }]]
   ```
   Merge these with any `android`, `ios` or `plugins` entries already there.
5. Android: register the package name and debug SHA-1 in Firebase (`cd android && ./gradlew signingReport` after the first build). iOS: register the bundle ID and copy its client ID into `.env`.

## Run
- Web: `npx expo start --web`
- Android: `npx expo run:android`
- iOS (macOS only): `npx expo run:ios`

Native Google Sign-In does not work in Expo Go, so use the commands above.

## Deploy to Netlify
Push to GitHub, import the repo in Netlify, and add the `.env` values as environment variables (`netlify.toml` sets the build). Then add the Netlify domain under Firebase **Authentication > Settings > Authorized domains**.

## Authentication flow
1. The user taps **Login with Google** (popup on web, native account picker on mobile).
2. Firebase verifies the Google credential and creates a session.
3. The app checks that the email is verified and its domain matches. If not, it signs out and shows the error.
4. The profile is saved in `users/{uid}` and the dashboard unlocks.

## How domain restriction works
- **Account picker:** the `hd` hint (web) suggests company accounts. It is not relied on.
- **App:** exact domain match in `src/lib/domain.ts`.
- **Database:** `firestore.rules` checks the domain in the signed token, so a modified client still cannot read or write data.

A rejected account can still appear in Firebase Authentication, but it has no data access. A Firebase blocking function could prevent its creation.

## Security and roles
- `Stack.Protected` blocks direct URL access to the dashboard.
- The Firebase SDK stores and refreshes tokens; the app never handles them manually beyond passing Google's ID token to Firebase.
- Everyone starts as `user`. To make an admin, change `role` to `admin` in the Firestore console. Admins see the member list.

## Structure
- `src/app`: screens and route guards
- `src/context`: auth state
- `src/lib`: Firebase, platform-specific auth, domain check, styles

## Changing the domain
Update `EXPO_PUBLIC_ALLOWED_DOMAIN` **and** the pattern in `firestore.rules`.
