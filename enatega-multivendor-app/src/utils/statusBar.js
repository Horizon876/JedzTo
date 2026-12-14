import { Platform, StatusBar } from 'react-native'

/** @param {'Pink' | 'Dark' | string} themeValue */
export function statusBarStyleForTheme(themeValue) {
  return themeValue === 'Dark' ? 'light-content' : 'dark-content'
}

/** Android 15+/16 emulators drop StatusBar.setBackgroundColor. */
export function setStatusBarBackground(color) {
  if (Platform.OS !== 'android') return
  if (typeof StatusBar.setBackgroundColor === 'function') {
    StatusBar.setBackgroundColor(color)
  }
}

export function setStatusBarStyle(style) {
  if (typeof StatusBar.setBarStyle === 'function') {
    StatusBar.setBarStyle(style)
  }
}

export function setStatusBarTranslucent(value) {
  if (Platform.OS !== 'android') return
  if (typeof StatusBar.setTranslucent === 'function') {
    StatusBar.setTranslucent(value)
  }
}
