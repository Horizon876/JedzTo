import React, { useState, useRef, useContext, useEffect, useMemo } from 'react'
import { View, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, Platform, StatusBar, Modal, ScrollView, AppState, Linking, Switch, ActivityIndicator } from 'react-native'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'
import { useMutation } from '@apollo/client'
import gql from 'graphql-tag'
import { scale } from '../../utils/scaling'
import { Deactivate } from '../../apollo/mutations'
import { FavouriteRestaurant, profile } from '../../apollo/queries'
import { theme } from '../../utils/themeColors'
import UserContext from '../../context/User'
import ThemeContext from '../../ui/ThemeContext/ThemeContext'
import styles from './styles'
import { FlashMessage } from '../../ui/FlashMessage/FlashMessage'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { alignment } from '../../utils/alignment'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import analytics from '../../utils/analytics'
import { Feather, MaterialIcons, EvilIcons } from '@expo/vector-icons'
import { HeaderBackButton } from '@react-navigation/elements'
import navigationService from '../../routes/navigationService'
import { useTranslation } from 'react-i18next'
import Spinner from '../../components/Spinner/Spinner'
import { LocationContext } from '../../context/Location'
import ButtonContainer from '../../components/Account/ButtonContainer/ButtonContainer'
import { pushToken, updateNotificationStatus } from '../../apollo/mutations'
import CheckboxBtn from '../../ui/FdCheckbox/CheckboxBtn'
import LogoutModal from '../../components/Sidebar/LogoutModal/LogoutModal'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import LanguageModal from '../../components/LanguageModalize/LanguageModal'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Localization from 'expo-localization'
import { languageTypes } from '../../components/LanguageModalize/LanguageModal'
import Constants from 'expo-constants'

import useNetworkStatus from '../../utils/useNetworkStatus'
import ErrorView from '../../components/ErrorView/ErrorView'
import { shouldRememberPersonalDetails } from '../../utils/customerDetailsStorage'

const PUSH_TOKEN = gql`
  ${pushToken}
`
const UPDATE_NOTIFICATION_TOKEN = gql`
  ${updateNotificationStatus}
`

const DEACTIVATE = gql`
  ${Deactivate}
`

const PROFILE = gql`
  ${profile}
`

function Account(props) {
  const embedded = Boolean(props?.embedded)
  const Analytics = analytics()
  const navigation = useNavigation()
  const route = useRoute()
  const { params } = route
  const { t, i18n } = useTranslation()
  const insets = useSafeAreaInsets()
  const [toggleView, setToggleView] = useState(true)
  const [showPass, setShowPass] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [lngModalVisible, setLngModalVisible] = useState(false)
  const [deleteModalVisible, setDeleteModalVisible] = useState(false)
  const [selectedLanguage, setselectedLanguage] = useState('')
  const [spinnerLoading, setSpinnerLoading] = useState(false)
  // Once the profile has rendered once, we never blank the screen for a
  // background refetch again (prevents the toggle-triggered content flicker).
  const hasLoadedProfileRef = useRef(false)
  const stableProfileRef = useRef(null)

  const [orderNotification, orderNotificationSetter] = useState()
  const [offerNotification, offerNotificationSetter] = useState()
  const [btnText, setBtnText] = useState(null)
  const [appState, setAppState] = useState(AppState.currentState)
  const [showSavedPersonal, setShowSavedPersonal] = useState(true)

  useFocusEffect(
    React.useCallback(() => {
      let active = true
      ;(async () => {
        const remember = await shouldRememberPersonalDetails()
        if (active) setShowSavedPersonal(remember)
      })()
      return () => {
        active = false
      }
    }, [])
  )

  const [uploadToken] = useMutation(PUSH_TOKEN)
  const { logout } = useContext(UserContext)
  const themeContext = useContext(ThemeContext)
  const { isConnected: connect, setIsConnected: setConnect } = useNetworkStatus()
  const { profile, loadingProfile, errorProfile } = useContext(UserContext)
  const termsUrl = 'https://jedzto.com/regulamin'
  const privacyUrl = 'https://jedzto.com/polityka-prywatnosci'
  const alcoholTermsUrl = 'https://jedzto.com/regulamin-alkohol'
  const [mutate, { loading }] = useMutation(UPDATE_NOTIFICATION_TOKEN, {
    onCompleted,
    onError
  })

  const currentTheme = {
    isRTL: i18n.dir() === 'rtl',
    ThemeValue: themeContext.ThemeValue,
    ...theme[themeContext.ThemeValue]
  }
  const resolvedProfile = useMemo(() => {
    if (!profile) return stableProfileRef.current
    return {
      ...(stableProfileRef.current ?? {}),
      ...profile
    }
  }, [profile])
  const safeOrderNotification = orderNotification ?? resolvedProfile?.isOrderNotification ?? false
  const safeOfferNotification = offerNotification ?? resolvedProfile?.isOfferNotification ?? false

  const [deactivated, { loading: deactivateLoading }] = useMutation(DEACTIVATE, {
    onCompleted: onCompletedDeactivate,
    onError: onErrorDeactivate
  })
  const sheetTranslate = useSharedValue(480)
  const overlayOpacity = useSharedValue(0)

  useEffect(() => {
    if (!deleteModalVisible) return
    sheetTranslate.value = 480
    overlayOpacity.value = 0
    overlayOpacity.value = withTiming(1, { duration: 200 })
    sheetTranslate.value = withTiming(0, {
      duration: 320,
      easing: Easing.out(Easing.cubic)
    })
  }, [deleteModalVisible])

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value
  }))
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetTranslate.value }]
  }))
  useEffect(() => {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(currentTheme.menuBar)
    }
    StatusBar.setBarStyle(themeContext.ThemeValue === 'Dark' ? 'light-content' : 'dark-content')
  }, [])

  useEffect(() => {
    async function Track() {
      await Analytics.track(Analytics.events.NAVIGATE_TO_PROFILE)
    }
    Track()
  }, [])
  useEffect(() => {
    if (embedded) {
      props.navigation.setOptions({ headerShown: false })
      checkPermission()
      return
    }
    props.navigation.setOptions({
      title: t('Account'),
      headerRight: null,
      headerTitleAlign: 'center',
      headerTitleStyle: {
        color: currentTheme.newFontcolor,
        fontWeight: 'bold'
      },
      headerTitleContainerStyle: {
        marginTop: '2%',
        paddingLeft: scale(25),
        paddingRight: scale(25),
        height: '75%',
        marginLeft: 0
      },
      headerStyle: {
        backgroundColor: currentTheme.newheaderBG,
        elevation: 0
      },
      passChecker: showPass,
      closeIcon: toggleView,
      closeModal: setToggleView,
      modalSetter: setModalVisible,
      passwordButton: setShowPass,
      headerLeft: () => (
        <HeaderBackButton
          truncatedLabel=''
          backImage={() => (
            <View>
              <MaterialIcons name='arrow-back' size={25} color={currentTheme.newIconColor} />
            </View>
          )}
          onPress={() => {
            navigationService.goBack()
          }}
        />
      )
    })
    checkPermission()
  }, [embedded, props.navigation, showPass, toggleView, themeContext.ThemeValue, selectedLanguage])

  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange)
  }, [])

  useEffect(() => {
    if (profile) {
      stableProfileRef.current = {
        ...(stableProfileRef.current ?? {}),
        ...profile
      }
    }
  }, [profile])

  useEffect(() => {
    if (loading) return
    orderNotificationSetter(resolvedProfile?.isOrderNotification ?? false)
    offerNotificationSetter(resolvedProfile?.isOfferNotification ?? false)
  }, [loading, resolvedProfile])

  useEffect(() => {
    if (!lngModalVisible) {
      fetchSelectedLanguage()
    }
  }, [lngModalVisible])

  useEffect(() => {
    return () => {
      setSpinnerLoading(false)
    }
  }, [])

  const _handleAppStateChange = async (nextAppState) => {
    if (nextAppState === 'active') {
      let token = null
      const permission = await getPermission()
      if (permission === 'granted') {
        if (!resolvedProfile?.notificationToken) {
          token = await Notifications.getExpoPushTokenAsync({
            projectId: Constants.expoConfig.extra.eas.projectId
          })
          uploadToken({ variables: { token: token.data } })
        }
        offerNotificationSetter(resolvedProfile?.isOfferNotification)
        orderNotificationSetter(resolvedProfile?.isOrderNotification)
      } else {
        offerNotificationSetter(false)
        orderNotificationSetter(false)
      }
    }
    setAppState(nextAppState)
  }

  const fetchSelectedLanguage = async () => {
    const lang = await AsyncStorage.getItem('enatega-language-name')
    const systemLangCode = Localization?.locale?.split('-')[0]

    if (lang) {
      setselectedLanguage(lang)
    } else {
      // Find the language value based on the system language code
      const matchedLanguage = languageTypes.find((langType) => langType.code === systemLangCode)
      // Set to the language value if found, otherwise default to 'English'
      setselectedLanguage(matchedLanguage ? matchedLanguage.value : 'English')
    }
  }

  async function checkPermission() {
    const permission = await getPermission()
    if (permission !== 'granted') {
      offerNotificationSetter(false)
      orderNotificationSetter(false)
    } else {
      offerNotificationSetter(resolvedProfile?.isOfferNotification)
      orderNotificationSetter(resolvedProfile?.isOrderNotification)
    }
  }

  async function getPermission() {
    const { status } = await Notifications.getPermissionsAsync()
    return status
  }

  async function requestPermission() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    let finalStatus = existingStatus

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync()
      finalStatus = status
    }

    return finalStatus
  }

  function toggleTheme() {
    if (themeContext.ThemeValue === 'Pink') {
      themeContext.dispatch({ type: 'Dark' })
    } else {
      themeContext.dispatch({ type: 'Pink' })
    }
  }

  const onCompletedDeactivate = () => {
    setDeleteModalVisible(false)
    logout()
      .then(() => {
        navigation.reset({
          routes: [{ name: 'Main' }]
        })
        FlashMessage({ message: t('accountDeactivated'), duration: 5000 })
      })
      .catch((error) => {
        console.log(error)
      })
  }
  const onErrorDeactivate = (error) => {
    if (error.graphQLErrors) {
      FlashMessage({
        message: error.graphQLErrors[0].message
      })
    } else if (error.networkError) {
      FlashMessage({
        message: error.networkError.result.errors[0].message
      })
    } else {
      FlashMessage({
        message: "Couldn't delete account. Please try again later"
      })
    }
  }

  const handleCancel = () => {
    setModalVisible(false)
  }
  const handleLogout = async () => {
    try {
      setSpinnerLoading(true)
      setModalVisible(false)
      await Analytics.track(Analytics.events.USER_LOGGED_OUT)
      await Analytics.identify(null, null)
      await logout()
      navigation.reset({
        routes: [{ name: 'Main' }]
      })
      // navigation.closeDrawer()
      FlashMessage({ message: t('logoutMessage') })
    } catch (error) {
      console.error('Error during logout:', error)
    }
  }
  const logoutClick = () => {
    setModalVisible(true)
  }

  async function deactivatewithemail() {
    try {
      await deactivated({
        variables: { isActive: false, email: resolvedProfile?.email }
      })
      setDeleteModalVisible(false)
      await logout()
      navigation.reset({
        routes: [{ name: 'Main' }]
      })
      FlashMessage({ message: t('accountDeactivated') })
    } catch (error) {
      console.error('Error during deactivation mutation:', error)
    }
  }

  function onCompleted() {
    FlashMessage({
      message: t('notificationStatusUpdated')
    })
  }

  function onError(error) {
    try {
      FlashMessage({
        message: error.networkError.result.errors[0].message
      })
    } catch (err) {}
  }

  async function updateNotificationStatus(notificationCheck) {
    let orderNotify, offerNotify
    if (!Device.isDevice) {
      FlashMessage({
        message: t('notificationNotWork')
      })
      console.log('Device is not available, returning early')
      return
    }

    // Request permission if not granted
    const permission = await requestPermission()

    if (permission !== 'granted') {
      console.log('Permission not granted, opening settings')
      FlashMessage({
        message: t('notificationPermissionDenied') || 'Please enable notifications in Settings'
      })
      Linking.openSettings()
      return
    }

    // Get push token if not available
    if (!resolvedProfile?.notificationToken) {
      try {
        const token = await Notifications.getExpoPushTokenAsync({
          projectId: Constants.expoConfig.extra.eas.projectId
        })
        await uploadToken({ variables: { token: token.data } })
      } catch (error) {
        console.log('Error getting push token:', error)
        FlashMessage({
          message: t('notificationTokenError') || 'Error setting up notifications'
        })
        return
      }
    }

    if (notificationCheck === 'offer') {
      console.log('Updating offer notification')
      offerNotify = !safeOfferNotification
      orderNotify = safeOrderNotification
      offerNotificationSetter(offerNotify)
    }

    if (notificationCheck === 'order') {
      console.log('Updating order notification')
      orderNotify = !safeOrderNotification
      offerNotify = safeOfferNotification
      orderNotificationSetter(orderNotify)
    }

    console.log('Calling mutate with variables:', {
      offerNotification: offerNotify,
      orderNotification: orderNotify
    })
    mutate({
      variables: {
        offerNotification: offerNotify,
        orderNotification: orderNotify
      }
    })
  }

  // Do not toast on errorProfile here: AccountHub stays mounted in tabs, so a
  // transient profile miss after account delete / re-login would flash
  // "Błąd w profilu" even while checkout continues successfully.

  // Show the full-screen loader ONLY until the profile has loaded the first
  // time. After that, background refetches (e.g. toggling a notification
  // preference) may briefly flip loadingProfile true or return undefined data
  // from the cache-first refetch — but we must never blank the screen again,
  // or all the content below the toggles disappears and flickers back.
  if (resolvedProfile) hasLoadedProfileRef.current = true
  if (!profile && !loadingProfile) {
    hasLoadedProfileRef.current = false
    stableProfileRef.current = null
  }
  if ((loadingProfile && !hasLoadedProfileRef.current) || spinnerLoading) return <Spinner backColor={currentTheme.CustomLoadingBG} spinnerColor={currentTheme.main} />

  if (!connect) return <ErrorView refetchFunctions={[]} />

  const closeDeleteSheet = () => {
    if (deactivateLoading) return
    overlayOpacity.value = withTiming(0, { duration: 180 })
    sheetTranslate.value = withTiming(480, {
      duration: 260,
      easing: Easing.in(Easing.cubic)
    })
    setTimeout(() => setDeleteModalVisible(false), 270)
  }

  const deleteModal = (
    <Modal
      transparent
      animationType='none'
      visible={deleteModalVisible}
      onRequestClose={closeDeleteSheet}
    >
      <View style={styles(currentTheme).centeredView}>
        <Animated.View
          pointerEvents='none'
          style={[styles(currentTheme).modalBackdrop, overlayStyle]}
        />
        <TouchableWithoutFeedback onPress={closeDeleteSheet}>
          <View collapsable={false} style={styles(currentTheme).modalDismissHit} />
        </TouchableWithoutFeedback>
        <Animated.View
          pointerEvents='auto'
          style={[
            styles(currentTheme).modalView,
            { paddingBottom: Math.max(insets.bottom, scale(16)) + scale(8) },
            sheetStyle
          ]}
        >
          <View style={styles(currentTheme).modalHandle} />
          <View style={styles(currentTheme).modalIconWrap}>
            <Feather name='trash-2' size={scale(22)} color='#DC2626' />
          </View>
          <TextDefault
            bolder
            H4
            center
            textColor={currentTheme.fontMainColor}
            style={styles(currentTheme).modalTitle}
          >
            {t('DeleteConfirmation')}
          </TextDefault>
          <TextDefault
            small
            center
            textColor={currentTheme.fontFifthColor || currentTheme.gray500 || '#8E8E93'}
            style={styles(currentTheme).modalBody}
          >
            {t('permanentDeleteMessage')}
          </TextDefault>
          <View style={styles(currentTheme).modalActions}>
            <TouchableOpacity
              style={[
                styles(currentTheme).btn,
                styles(currentTheme).btnDelete,
                { opacity: deactivateLoading ? 0.5 : 1 }
              ]}
              onPress={deactivatewithemail}
              disabled={deactivateLoading}
            >
              {deactivateLoading ? (
                <Spinner backColor='transparent' spinnerColor='#FFFFFF' size='small' />
              ) : (
                <TextDefault bolder H5 textColor='#FFFFFF'>
                  {t('yesSure')}
                </TextDefault>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles(currentTheme).btn, styles(currentTheme).btnCancel]}
              onPress={closeDeleteSheet}
              disabled={deactivateLoading}
            >
              <TextDefault bolder H5 textColor={currentTheme.fontMainColor}>
                {t('Cancel')}
              </TextDefault>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  )

  if (embedded) {
    const isDark = themeContext.ThemeValue === 'Dark'
    const muted = isDark ? '#8E8E93' : '#6B7280'
    const accent = currentTheme.linkColor || '#00A8FF'
    const displayName = resolvedProfile?.name?.trim() || ''
    const initials = displayName
      ? displayName
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
      : 'JT'
    const LinkRow = ({ icon, label, onPress, isLast }) => (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[styles(currentTheme).hubLinkRow, !isLast && styles(currentTheme).hubRowDivider]}
      >
        <View style={styles(currentTheme).hubLinkLeft}>
          <View style={styles(currentTheme).hubIconWrap}>
            <Feather name={icon} size={scale(15)} color={accent} />
          </View>
          <TextDefault H5 bolder textColor={currentTheme.fontMainColor} isRTL>
            {label}
          </TextDefault>
        </View>
        <Feather
          name={currentTheme.isRTL ? 'chevron-left' : 'chevron-right'}
          size={scale(16)}
          color={muted}
        />
      </TouchableOpacity>
    )

    return (
      <View style={[styles(currentTheme).formContainer, styles(currentTheme).hubScreen]}>
        <ScrollView
          style={styles().flex}
          contentContainerStyle={styles(currentTheme).hubContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles(currentTheme).hubProfileCard}>
            <View style={styles(currentTheme).hubAvatar}>
              {showSavedPersonal && displayName ? (
                <TextDefault bolder H5 textColor='#FFFFFF'>
                  {initials}
                </TextDefault>
              ) : (
                <Feather name='user' size={scale(20)} color='#FFFFFF' />
              )}
            </View>
            <View style={styles(currentTheme).hubProfileText}>
              {showSavedPersonal ? (
                <>
                  <TextDefault H4 bolder textColor={currentTheme.fontMainColor} isRTL>
                    {displayName || '—'}
                  </TextDefault>
                  {!!resolvedProfile?.phone && (
                    <TextDefault small textColor={muted} style={styles(currentTheme).hubProfileMeta} isRTL>
                      {resolvedProfile.phone}
                    </TextDefault>
                  )}
                </>
              ) : (
                <>
                  <TextDefault H5 bolder textColor={currentTheme.fontMainColor} isRTL>
                    {t('guestSessionNoSave')}
                  </TextDefault>
                  <TextDefault small textColor={muted} style={styles(currentTheme).hubProfileMeta} isRTL>
                    {t('guestSessionNoSaveHint')}
                  </TextDefault>
                </>
              )}
            </View>
          </View>

          <TextDefault small bolder textColor={muted} style={styles(currentTheme).hubSectionLabel} isRTL>
            {t('legal')}
          </TextDefault>
          <View style={styles(currentTheme).hubCard}>
            <LinkRow icon='file-text' label={t('serviceTerms')} onPress={() => Linking.openURL(termsUrl)} />
            <LinkRow
              icon='shield'
              label={t('privacyPolicy')}
              onPress={() => Linking.openURL(privacyUrl)}
            />
            <LinkRow
              icon='alert-circle'
              label={t('alcoholTerms')}
              onPress={() => Linking.openURL(alcoholTermsUrl)}
              isLast
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            style={styles(currentTheme).hubDeleteBtn}
            onPress={() => setDeleteModalVisible(true)}
          >
            <View style={styles(currentTheme).hubDeleteIconWrap}>
              <Feather name='trash-2' size={scale(15)} color={currentTheme.red600 || '#DC2626'} />
            </View>
            <View style={styles(currentTheme).hubDeleteText}>
              <TextDefault H5 bolder textColor={currentTheme.red600 || '#DC2626'} isRTL>
                {t('deleteMyData')}
              </TextDefault>
            </View>
            <Feather
              name={currentTheme.isRTL ? 'chevron-left' : 'chevron-right'}
              size={scale(16)}
              color={currentTheme.red600 || '#DC2626'}
            />
          </TouchableOpacity>
        </ScrollView>
        {deleteModal}
      </View>
    )
  }

  return (
    <>
      <View style={styles(currentTheme).formContainer}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles(currentTheme).flex}>
          <ScrollView style={styles().flex} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false} alwaysBounceVertical={false}>
            <View style={styles(currentTheme).mainContainer}>
              <View style={styles(currentTheme).padding}>
                <TextDefault H2 bolder textColor={currentTheme.fontThirdColor} isRTL>
                  {t('Account')}
                </TextDefault>
              </View>

              <View style={styles(currentTheme).subContainer}>
                <View>
                  <ButtonContainer title={t('email')} detail={resolvedProfile?.email} status={resolvedProfile?.emailIsVerified ? 'verified' : 'notVerified'} onPress='null' />
                  <View style={styles(currentTheme).line} />
                  <ButtonContainer
                    title={t('phone')}
                    detail={resolvedProfile?.phone}
                    status={resolvedProfile?.phoneIsVerified ? 'verified' : 'notVerified'}
                    onPress={() =>
                      navigation.navigate('PhoneNumber', {
                        prevScreen: 'Account'
                      })
                    }
                  />
                  <View style={styles(currentTheme).line} />
                  <ButtonContainer
                    title={t('name')}
                    detail={resolvedProfile?.name}
                    status='null'
                    onPress={() =>
                      navigation.navigate('EditName', {
                        name: resolvedProfile?.name,
                        phone: resolvedProfile?.phone
                      })
                    }
                  />
                  <View style={styles(currentTheme).line} />

                  <View style={[styles().padding]}>
                    <TextDefault H5 bolder textColor={currentTheme.fontThirdColor} isRTL>
                      {t('language')}
                    </TextDefault>
                    <TouchableOpacity
                      style={[styles(currentTheme).linkContainer, styles(currentTheme).flexRow]}
                      onPress={() => {
                        setLngModalVisible(true)
                      }}
                    >
                      <TextDefault style={styles().drawerContainer} textColor={currentTheme.fontMainColor} small H5 bolder isRTL>
                        {selectedLanguage}
                      </TextDefault>

                      <View style={[styles(currentTheme).leftContainer, styles(currentTheme).flexRow]}>
                        <TextDefault style={styles().drawerContainer} textColor={currentTheme.linkColor} small H5 bolder isRTL>
                          {t('edit')}
                        </TextDefault>
                        <EvilIcons name={currentTheme.isRTL ? 'chevron-left' : 'chevron-right'} size={scale(30)} color={currentTheme.darkBgFont} />
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View style={styles(currentTheme).line} />

                  <ButtonContainer title={t('DeleteAccount')} detail={''} status='null' onPress={() => setDeleteModalVisible(true)} />
                  <View style={styles(currentTheme).line} />
                </View>

                <View style={styles(currentTheme).mainContainerArea}>
                  <View style={[styles(currentTheme).languageContainer, styles().checkboxSettings, styles().padding]}>
                    <View>
                      {loading && btnText === 'order'
                        ? <ActivityIndicator size='small' color={currentTheme.main} />
                        : (
                          <CheckboxBtn
                            checked={safeOrderNotification}
                            onPress={() => {
                              updateNotificationStatus('order')
                              setBtnText('order')
                            }}
                          />
                          )}
                    </View>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        updateNotificationStatus('order')
                        setBtnText('order')
                      }}
                    >
                      <View style={styles(currentTheme).notificationChekboxContainer}>
                        <TextDefault
                          textColor={currentTheme.darkBgFont}
                          style={alignment.MLsmall}
                          isRTL
                        >
                          {' '}
                          {t('receivePushNotification')}{' '}
                        </TextDefault>
                      </View>
                    </TouchableOpacity>
                  </View>

                  <View style={[styles(currentTheme).languageContainer, styles().checkboxSettings, styles().padding]}>
                    <Switch
                      trackColor={{ false: currentTheme.gray200 || '#d1d5db', true: currentTheme.main }}
                      thumbColor={safeOfferNotification ? currentTheme.white || '#ffffff' : '#f4f3f4'}
                      ios_backgroundColor={currentTheme.gray200 || '#d1d5db'}
                      onValueChange={() => {
                        updateNotificationStatus('offer')
                        setBtnText('offer')
                      }}
                      value={safeOfferNotification}
                    />
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={{ flex: 1 }}
                      onPress={() => {
                        updateNotificationStatus('offer')
                        setBtnText('offer')
                      }}
                    >
                      <View style={styles(currentTheme).notificationChekboxContainer}>
                        <TextDefault textColor={currentTheme.darkBgFont} style={alignment.MLsmall} isRTL>
                          {' '}
                          {t('receiveOfferByEmail')}{' '}
                        </TextDefault>
                      </View>
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>{loading && btnText === 'offer' && <ActivityIndicator size='small' color={currentTheme.main} />}</View>
                  </View>

                  <View style={[styles(currentTheme).languageContainer, styles().checkboxSettings, styles().padding]}>
                    <View>
                      <CheckboxBtn checked={themeContext.ThemeValue === 'Dark'} onPress={() => toggleTheme()} />
                    </View>
                    <TouchableOpacity activeOpacity={0.7} onPress={() => toggleTheme()}>
                      <View style={styles(currentTheme).notificationChekboxContainer}>
                        <TextDefault numberOfLines={1} textColor={currentTheme.darkBgFont} style={alignment.MLsmall} isRTL>
                          {' '}
                          {t('turnOnDarkTheme')}{' '}
                        </TextDefault>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                <View>
                  <TextDefault H2 bolder textColor={currentTheme.fontThirdColor} style={styles().padding} isRTL>
                    {t('legal')}
                  </TextDefault>
                  <ButtonContainer
                    title={t('serviceTerms')}
                    detail={''}
                    status='null'
                    onPress={() => {
                      Linking.openURL(termsUrl)
                    }}
                  />
                  <View style={styles(currentTheme).line} />

                  <ButtonContainer
                    title={t('privacyPolicy')}
                    detail={''}
                    status='null'
                    onPress={() => {
                      Linking.openURL(privacyUrl)
                    }}
                  />
                  <View style={styles(currentTheme).line} />

                  <ButtonContainer
                    title={t('alcoholTerms')}
                    detail={''}
                    status='null'
                    onPress={() => {
                      Linking.openURL(alcoholTermsUrl)
                    }}
                  />
                </View>

                <View style={styles(currentTheme).containerButton}>
                  <TouchableOpacity activeOpacity={0.5} style={styles(currentTheme).addButton} onPress={logoutClick}>
                    <View style={styles(currentTheme).contentContainer}>
                      <TextDefault bold H5 textColor={currentTheme.red600}>
                        {t('Logout')}
                      </TextDefault>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>

          {deleteModal}

          <LogoutModal visible={modalVisible} onCancel={handleCancel} onLogout={handleLogout} showCrossButton />
          <LanguageModal currentTheme={currentTheme} modalVisible={lngModalVisible} setModalVisible={setLngModalVisible} setselectedLanguage={setselectedLanguage} showCrossButton />
        </KeyboardAvoidingView>
      </View>
    </>
  )
}

export default Account
