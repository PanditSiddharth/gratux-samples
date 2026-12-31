# Gratux samples

Apps created using Gratux, an Android phone IDE. Gratux lists them by category from `index.json`, then downloads, builds and installs the one you pick.

| Category | Samples | Note |
| --- | --- | --- |
| [React Native](react-native) | 1 | Debug builds work on the phone (beta). |
| [Expo](expo) | 0 | Build on the phone is not supported yet. |
| [Kotlin · Jetpack Compose](compose) | 0 |  |
| [Java](java) | 0 |  |
| [XML Views](xml-views) | 0 |  |
| [Flutter · Dart](flutter) | 0 | Needs a server over SSH. |
| [Native C/C++ (NDK)](native) | 0 | Beta on the phone. |
| [Capacitor (web apps)](capacitor) | 0 |  |

## Adding a sample

Put the project in `<category>/<name>/` without `node_modules` or build output, then add one entry to `samples` in `index.json` with `id` (unique), `category`, `name`, `type`, `description` and `path`.
