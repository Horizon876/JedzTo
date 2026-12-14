import * as Location from 'expo-location'
import { getLocationFromStorage } from './useWatchLocation'

export default function useLocation() {
  const getLocationPermission = async () => {
    const {
      status,
      canAskAgain
    } = await Location.getForegroundPermissionsAsync()
    return { status, canAskAgain }
  }

  const askLocationPermission = async () => {
    let finalStatus = null
    let finalCanAskAgain = null
    const {
      status: currentStatus,
      canAskAgain: currentCanAskAgain
    } = await Location.getForegroundPermissionsAsync()
    finalStatus = currentStatus === 'granted' ? 'granted' : 'denied'
    finalCanAskAgain = currentCanAskAgain
    if (currentStatus === 'granted') {
      return { status: finalStatus, canAskAgain: finalCanAskAgain }
    }
    if (currentCanAskAgain) {
      const {
        status,
        canAskAgain
      } = await Location.requestForegroundPermissionsAsync()
      finalStatus = status === 'granted' ? 'granted' : 'denied'
      finalCanAskAgain = canAskAgain
      if (status === 'granted') {
        return { status: finalStatus, canAskAgain: finalCanAskAgain }
      }
    }
    return { status: finalStatus, canAskAgain: finalCanAskAgain }
  }

  const getCurrentLocation = async () => {
    const stored = await getLocationFromStorage()
    if (stored?.latitude && stored?.longitude) {
      return { coords: stored, error: false }
    }
    const { status } = await askLocationPermission()
    if (status !== 'granted') {
      return { error: true, message: 'Location permission was not granted' }
    }

    const withTimeout = (promise, ms) =>
      Promise.race([
        promise,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Location timed out')), ms)
        )
      ])

    try {
      const lastKnown = await Location.getLastKnownPositionAsync().catch(() => null)
      const accuracy =
        Location.Accuracy?.Balanced ?? Location.Accuracy?.Low ?? 3
      const fresh = await withTimeout(
        Location.getCurrentPositionAsync({ accuracy }),
        5000
      ).catch(() => null)
      const coords = fresh?.coords || lastKnown?.coords
      if (!coords?.latitude || !coords?.longitude) {
        return { error: true, message: 'Could not get location' }
      }
      return { coords, error: false }
    } catch (e) {
      console.log('location error', e)
      return { error: true, message: e.message }
    }
  }

  return { getCurrentLocation, getLocationPermission }
}
