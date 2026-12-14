import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming
} from 'react-native-reanimated'
import Svg, { Circle, Path, Rect } from 'react-native-svg'
import { fontStyles } from '../../utils/fontStyles'
import { JEDZ_COLOR, TO_COLOR } from '../Logo/Logo'

const BAG = JEDZ_COLOR
const PIN = TO_COLOR
const CUTLERY = '#FFFFFF'

const ICON = 168
const ENTRANCE = 120
const BAG_MS = 640
const UTENSIL_MS = 560
const PIN_MS = 520
const MARK_DELAY = ENTRANCE + 900
const MARK_MS = 560
const HOLD_MS = 1100
const TOTAL_MS = MARK_DELAY + MARK_MS + HOLD_MS

function BagSvg() {
  return (
    <Svg width={ICON} height={ICON} viewBox='0 0 168 168'>
      <Path
        d='M56 58 C56 38 70 28 84 28 C98 28 112 38 112 58'
        stroke={BAG}
        strokeWidth={14}
        strokeLinecap='round'
        fill='none'
      />
      <Rect x={34} y={54} width={100} height={92} rx={26} fill={BAG} />
    </Svg>
  )
}

function ForkSvg() {
  return (
    <Svg width={36} height={72} viewBox='0 0 36 72'>
      <Path
        d='M10 6 V26 M18 6 V26 M26 6 V26 M10 26 H26 M18 26 V64'
        stroke={CUTLERY}
        strokeWidth={4.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        fill='none'
      />
    </Svg>
  )
}

function KnifeSvg() {
  return (
    <Svg width={28} height={72} viewBox='0 0 28 72'>
      <Path
        d='M14 8 C20 18 22 32 16 40 L14 64'
        stroke={CUTLERY}
        strokeWidth={5}
        strokeLinecap='round'
        fill='none'
      />
      <Path
        d='M14 8 C8 20 10 34 14 40'
        stroke={CUTLERY}
        strokeWidth={3.5}
        strokeLinecap='round'
        fill='none'
      />
    </Svg>
  )
}

function PinSvg() {
  return (
    <Svg width={44} height={56} viewBox='0 0 44 56'>
      <Circle cx={22} cy={18} r={14} fill={PIN} />
      <Circle cx={22} cy={18} r={5.5} fill='#0B1B14' />
      <Path d='M10 26 L22 52 L34 26 Z' fill={PIN} />
    </Svg>
  )
}

export default function AnimatedLogo({ onLoaded, onFinish }) {
  const bagOpacity = useSharedValue(0)
  const bagScale = useSharedValue(0.55)
  const bagY = useSharedValue(28)

  const forkX = useSharedValue(-22)
  const forkOpacity = useSharedValue(0)
  const knifeX = useSharedValue(22)
  const knifeOpacity = useSharedValue(0)

  const pinY = useSharedValue(-36)
  const pinOpacity = useSharedValue(0)
  const pinScale = useSharedValue(0.7)

  const markOpacity = useSharedValue(0)
  const markY = useSharedValue(14)
  const underlineScale = useSharedValue(0)
  const underlineOpacity = useSharedValue(0)

  useEffect(() => {
    onLoaded?.()

    bagOpacity.value = withDelay(ENTRANCE, withTiming(1, { duration: 280, easing: Easing.out(Easing.quad) }))
    bagScale.value = withDelay(
      ENTRANCE,
      withTiming(1, { duration: BAG_MS, easing: Easing.out(Easing.back(1.5)) })
    )
    bagY.value = withDelay(
      ENTRANCE,
      withTiming(0, { duration: BAG_MS, easing: Easing.out(Easing.back(1.2)) })
    )

    const utensilDelay = ENTRANCE + 360
    forkOpacity.value = withDelay(utensilDelay, withTiming(1, { duration: 180 }))
    forkX.value = withDelay(
      utensilDelay,
      withTiming(0, { duration: UTENSIL_MS, easing: Easing.out(Easing.back(1.35)) })
    )
    knifeOpacity.value = withDelay(utensilDelay + 50, withTiming(1, { duration: 180 }))
    knifeX.value = withDelay(
      utensilDelay + 50,
      withTiming(0, { duration: UTENSIL_MS, easing: Easing.out(Easing.back(1.35)) })
    )

    const pinDelay = ENTRANCE + 620
    pinOpacity.value = withDelay(pinDelay, withTiming(1, { duration: 160 }))
    pinY.value = withDelay(
      pinDelay,
      withTiming(0, { duration: PIN_MS, easing: Easing.out(Easing.bounce) })
    )
    pinScale.value = withDelay(
      pinDelay,
      withSequence(
        withTiming(1.08, { duration: PIN_MS * 0.7, easing: Easing.out(Easing.quad) }),
        withTiming(1, { duration: 160, easing: Easing.inOut(Easing.quad) })
      )
    )

    markOpacity.value = withDelay(MARK_DELAY, withTiming(1, { duration: MARK_MS, easing: Easing.out(Easing.cubic) }))
    markY.value = withDelay(MARK_DELAY, withTiming(0, { duration: MARK_MS, easing: Easing.out(Easing.back(1.2)) }))
    underlineOpacity.value = withDelay(MARK_DELAY + 240, withTiming(1, { duration: 360 }))
    underlineScale.value = withDelay(
      MARK_DELAY + 240,
      withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) })
    )

    const timeout = setTimeout(() => {
      onFinish?.()
    }, TOTAL_MS)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const bagStyle = useAnimatedStyle(() => ({
    opacity: bagOpacity.value,
    transform: [{ translateY: bagY.value }, { scale: bagScale.value }]
  }))

  const forkStyle = useAnimatedStyle(() => ({
    opacity: forkOpacity.value,
    transform: [{ translateX: forkX.value }]
  }))

  const knifeStyle = useAnimatedStyle(() => ({
    opacity: knifeOpacity.value,
    transform: [{ translateX: knifeX.value }]
  }))

  const pinStyle = useAnimatedStyle(() => ({
    opacity: pinOpacity.value,
    transform: [{ translateY: pinY.value }, { scale: pinScale.value }]
  }))

  const markStyle = useAnimatedStyle(() => ({
    opacity: markOpacity.value,
    transform: [{ translateY: markY.value }]
  }))

  const underlineStyle = useAnimatedStyle(() => ({
    opacity: underlineOpacity.value,
    transform: [{ scaleX: underlineScale.value }]
  }))

  return (
    <View style={styles.container}>
      <View style={styles.iconStage}>
        <Animated.View style={[styles.bagWrap, bagStyle]}>
          <BagSvg />
        </Animated.View>
        <Animated.View style={[styles.forkWrap, forkStyle]}>
          <ForkSvg />
        </Animated.View>
        <Animated.View style={[styles.knifeWrap, knifeStyle]}>
          <KnifeSvg />
        </Animated.View>
        <Animated.View style={[styles.pinWrap, pinStyle]}>
          <PinSvg />
        </Animated.View>
      </View>

      <Animated.View style={[styles.row, markStyle]}>
        <Animated.Text style={[styles.text, styles.jedz]}>Jedz</Animated.Text>
        <Animated.Text style={[styles.text, styles.to]}>To</Animated.Text>
      </Animated.View>
      <Animated.View style={[styles.underlineRow, underlineStyle]}>
        <View style={[styles.underlineSegment, styles.underlineJedz]} />
        <View style={[styles.underlineSegment, styles.underlineTo]} />
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    overflow: 'visible',
    paddingHorizontal: 24
  },
  iconStage: {
    width: ICON,
    height: ICON,
    marginBottom: 18
  },
  bagWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center'
  },
  forkWrap: {
    position: 'absolute',
    left: 52,
    top: 70
  },
  knifeWrap: {
    position: 'absolute',
    left: 92,
    top: 70
  },
  pinWrap: {
    position: 'absolute',
    right: 14,
    top: 42
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    fontSize: 42,
    fontFamily: fontStyles.MuseoSans700,
    letterSpacing: 0.5
  },
  jedz: {
    color: JEDZ_COLOR
  },
  to: {
    color: TO_COLOR
  },
  underlineRow: {
    flexDirection: 'row',
    marginTop: 12,
    height: 4,
    width: 72,
    borderRadius: 2,
    overflow: 'hidden'
  },
  underlineSegment: {
    flex: 1,
    height: '100%'
  },
  underlineJedz: {
    backgroundColor: JEDZ_COLOR
  },
  underlineTo: {
    backgroundColor: TO_COLOR
  }
})
