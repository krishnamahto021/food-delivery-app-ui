# Chai Code — Food Delivery App UI

A React Native food delivery app built with **Expo** and **Expo Router** to practice stack, tab, and drawer navigation, auth gating, deep linking, and programmatic navigation.

## Project overview

**Chai Code** is a chai-focused delivery UI. Users onboard with phone verification (mock login), browse tapris on Home, open Restaurant Detail with **route params** (name + price), add items to a persisted cart, and check out. Profile opens a drawer with My Orders, Settings, Help, and Logout.

## Tech stack

- Expo SDK 56
- React Native 0.85
- Expo Router (file-based React Navigation)
- `@react-navigation/drawer`
- `@expo/vector-icons` (FontAwesome)
- AsyncStorage (auth + cart persistence)
- TypeScript

## How to run locally

```bash
npm install
npx expo start
```

Open in Expo Go, iOS Simulator, or Android Emulator.

## Navigation structure

```mermaid
flowchart TD
  Root[Root Stack + Auth Gate]
  Root --> Login[(Onboarding / Login Stack)]
  Root --> Main[(Tabs Shell)]
  Root --> DeepLink[restaurant/id deep link]

  Login --> Onboarding[Onboarding]
  Login --> Phone[Phone Verification]

  Main --> UserStack[User Stack]
  UserStack --> Tabs[Bottom Tabs]

  Tabs --> HomeStack[Home Stack nested in Home tab]
  Tabs --> Search[Search]
  Tabs --> Orders[Orders + cart badge]
  Tabs --> ProfileDrawer[Profile Drawer]

  HomeStack --> HomeList[Home List]
  HomeStack --> Restaurant[Restaurant Detail params]
  HomeStack --> Cart[Cart]

  ProfileDrawer --> Profile[Profile]
  ProfileDrawer --> MyOrders[My Orders]
  ProfileDrawer --> Settings[Settings]
  ProfileDrawer --> Help[Help]
  ProfileDrawer --> Logout[Logout reset]
```



### Navigator summary

| Navigator | Screens | Notes |
|-----------|---------|-------|
| Root Stack | Login, Main, Deep link entry | Auth redirect + splash |
| Login Stack | Onboarding → Phone verification | `reset` to main app after login |
| Bottom Tabs | Home, Search, Orders, Profile | Tab bar hidden on Restaurant Detail & Cart |
| Home Stack (nested) | Home → Restaurant Detail → Cart | Params: `id`, `name`, `price` |
| Profile Drawer | My Orders, Settings, Help, Logout | Custom drawer with avatar + user name |

## Programmatic navigation

| Method | Where used |
|--------|------------|
| `navigate` | Home → Restaurant Detail, Restaurant → Cart, drawer items |
| `goBack` | Phone verification back, Cart empty state |
| `replace` | Auth redirects in root layout |
| `reset` | `resetToMainApp()` / `resetToLogin()` via `router.dismissAll()` + `replace` |

See `src/lib/navigation.ts` and `src/lib/logout.ts`.

## Deep linking setup

**Scheme:** `foodapp`

**Example:** `foodapp://restaurant/123` opens **Chai Junction** in Restaurant Detail.

Flow:

1. Root route `app/restaurant/[id].tsx` receives the deep link
2. Redirects into the Home nested stack with params
3. Works best when already logged in

**Test on Android emulator:**

```bash
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/123"
```

**Test on iOS simulator:**

```bash
xcrun simctl openurl booted "foodapp://restaurant/123"
```

Config: `scheme: "foodapp"` in `app.json`.

## Auth flow

- Unauthenticated → `(onboarding)` login stack
- Phone OTP success → `resetToMainApp()`
- Logout → clears storage + cart → `resetToLogin()`
- State persisted in AsyncStorage (`user_verified`, `user_phone`)
- App reload restores session and redirects correctly

## Assumptions

- OTP is mocked (auto-generated) for demo purposes
- Cart is local mock state (AsyncStorage), not a real backend
- Restaurant `123` maps to **Chai Junction** in mock data
- Deep link demo assumes user is already logged in
- Orders tab badge reflects **cart item count**, not order history



