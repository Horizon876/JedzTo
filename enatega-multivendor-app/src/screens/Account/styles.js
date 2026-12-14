import { scale, verticalScale } from '../../utils/scaling'
import { StyleSheet } from 'react-native'
import { alignment } from '../../utils/alignment'
import { theme } from '../../utils/themeColors'
import { Dimensions } from 'react-native'
const {height} = Dimensions.get('screen')

const styles = (props = null) =>
  StyleSheet.create({
    flex: {
      flex: 1
    },
    formContainer: {
      flex: 1,
      width: '100%',
      backgroundColor: props !== null ? props.themeBackground : 'transparent',
    },
    containerInfo: {
      width: '100%',
      ...alignment.MTmedium
    },
    mainContainer: {
      flex: 1,
      backgroundColor: props !== null ? props.themeBackground : 'transparent',
    },
    subContainer: {
      ...alignment.MTmedium
    },
    //Modal
    centeredView: {
      flex: 1,
      justifyContent: 'flex-end'
    },
    modalBackdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.55)'
    },
    modalDismissHit: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.01)'
    },
    modalView: {
      width: '100%',
      backgroundColor: props?.ThemeValue === 'Dark' ? '#1C1C1E' : (props?.cardBackground || '#FFFFFF'),
      borderTopLeftRadius: scale(24),
      borderTopRightRadius: scale(24),
      paddingHorizontal: scale(20),
      paddingTop: scale(10),
      alignItems: 'center',
      borderTopWidth: 1,
      borderColor: props?.ThemeValue === 'Dark' ? '#2C2C2E' : '#E5E7EB'
    },
    modalHandle: {
      width: scale(40),
      height: scale(4),
      borderRadius: scale(2),
      backgroundColor: props?.ThemeValue === 'Dark' ? '#3A3A3C' : '#D1D5DB',
      marginBottom: scale(18)
    },
    modalIconWrap: {
      width: scale(56),
      height: scale(56),
      borderRadius: scale(28),
      backgroundColor: 'rgba(220, 38, 38, 0.14)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: scale(14)
    },
    modalTitle: {
      marginBottom: scale(8)
    },
    modalBody: {
      lineHeight: scale(20),
      paddingHorizontal: scale(8),
      marginBottom: scale(6)
    },
    modalActions: {
      width: '100%',
      marginTop: scale(18),
      gap: scale(10)
    },
    hubScreen: {
      backgroundColor: props?.ThemeValue === 'Dark' ? '#121212' : (props?.gray100 || '#F3F4F6')
    },
    hubContent: {
      flexGrow: 1,
      paddingHorizontal: scale(16),
      paddingTop: scale(16),
      paddingBottom: scale(110),
      gap: scale(8)
    },
    hubProfileCard: {
      backgroundColor: props?.ThemeValue === 'Dark' ? '#1C1C1E' : (props?.cardBackground || '#FFFFFF'),
      borderRadius: scale(16),
      borderWidth: 1,
      borderColor: props?.ThemeValue === 'Dark' ? '#2C2C2E' : '#E5E7EB',
      paddingVertical: scale(16),
      paddingHorizontal: scale(16),
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      marginBottom: scale(6)
    },
    hubAvatar: {
      width: scale(52),
      height: scale(52),
      borderRadius: scale(26),
      backgroundColor: '#00A8FF',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: props?.isRTL ? 0 : scale(14),
      marginLeft: props?.isRTL ? scale(14) : 0
    },
    hubProfileText: {
      flex: 1
    },
    hubProfileMeta: {
      marginTop: scale(2)
    },
    hubSectionLabel: {
      marginTop: scale(10),
      marginBottom: scale(6),
      marginLeft: scale(4),
      letterSpacing: 0.6,
      textTransform: 'uppercase'
    },
    hubCard: {
      backgroundColor: props?.ThemeValue === 'Dark' ? '#1C1C1E' : (props?.cardBackground || '#FFFFFF'),
      borderRadius: scale(14),
      borderWidth: 1,
      borderColor: props?.ThemeValue === 'Dark' ? '#2C2C2E' : '#E5E7EB',
      paddingHorizontal: scale(12),
      paddingVertical: scale(4),
      overflow: 'hidden'
    },
    hubRow: {
      paddingVertical: scale(10),
      gap: scale(2)
    },
    hubLinkRow: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: scale(12),
      minHeight: scale(48)
    },
    hubLinkLeft: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      gap: scale(10),
      flex: 1,
      paddingRight: scale(8)
    },
    hubIconWrap: {
      width: scale(32),
      height: scale(32),
      borderRadius: scale(9),
      backgroundColor: 'rgba(0, 168, 255, 0.14)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    hubRowDivider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: props?.ThemeValue === 'Dark' ? '#2C2C2E' : '#E5E7EB'
    },
    hubDeleteBtn: {
      marginTop: scale(16),
      minHeight: scale(52),
      borderRadius: scale(14),
      borderWidth: 1,
      borderColor: 'rgba(220, 38, 38, 0.35)',
      backgroundColor: 'rgba(220, 38, 38, 0.08)',
      paddingHorizontal: scale(12),
      paddingVertical: scale(10),
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      gap: scale(10)
    },
    hubDeleteIconWrap: {
      width: scale(32),
      height: scale(32),
      borderRadius: scale(9),
      backgroundColor: 'rgba(220, 38, 38, 0.16)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    hubDeleteText: {
      flex: 1
    },
    btn: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'stretch',
      height: scale(48),
      borderRadius: scale(14),
      borderWidth: 1,
      backgroundColor: 'transparent'
    },
    btnCancel: {
      borderColor: props?.ThemeValue === 'Dark' ? '#3A3A3C' : '#E5E7EB',
      backgroundColor: props?.ThemeValue === 'Dark' ? '#2C2C2E' : '#F3F4F6'
    },
    btnDelete: {
      borderWidth: 0,
      backgroundColor: props !== null ? props.red600 : '#DC2626'
    },
    modalInput: {
      height: scale(40),
      borderWidth: 1,
      borderColor: props != null ? props.verticalLine : '#B8B8B8',
      padding: 5,
      borderRadius: 6,
      color: props !== null ? props.newFontcolor : '#f9f9f9'
    },
    modal: {
      backgroundColor: props != null ? props.themeBackground : '#FFF',
      borderTopEndRadius: scale(20),
      borderTopStartRadius: scale(20),
      shadowOpacity: 0,
      paddingTop: 24,
      paddingBottom: 24,
      paddingLeft: 16,
      paddingRight: 16
    },
    width85: {
      width: '70%',
      //backgroundColor: theme.Pink.deleteButton
    },
    shadow: {
      shadowOffset: { width: 0, height: scale(2) },
      shadowColor: theme.Pink.black,
      shadowOpacity: 0.3,
      shadowRadius: scale(1),
      elevation: 5,
      borderWidth: 0.4,
      borderColor: '#e1e1e1'
    },
    backButton: {
      backgroundColor: theme.Pink.white,
      borderRadius: scale(50),
      width: scale(40),
      alignItems: 'flex-start',
      marginLeft: scale(5)
    },
    mainContainerArea: {
      backgroundColor: props !== null ? props.themeBackground : 'transparent',
    },
    languageContainer: {
      width: '100%',
      // backgroundColor: props !== null ? props.gray100 : '#FFF',
      // backgroundColor: 'red',
      // borderRadius: scale(10),
      // borderWidth: 1,
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignSelf: 'center',
      // borderColor: props !== null ? props.gray200 : '#E5E7EB',
      // ...alignment.PRmedium,
      ...alignment.PTmedium,
      ...alignment.PBmedium,
      borderBottomWidth: 0.2,
      borderBottomColor: props !== null ? props.color6 : '#9B9A9A'
      // ...alignment.PLmedium
    },
    changeLanguage: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      width: '100%',
      ...alignment.MBsmall
    },
    button: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'flex-end'
    },
    notificationContainer: {
      width: '100%',
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      ...alignment.PTmedium,
      ...alignment.PBmedium,
      ...alignment.PRsmall,
      ...alignment.PLsmall,
      ...alignment.MTxSmall
    },
    notificationChekboxContainer: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-between',
      ...alignment.MLxSmall,
      ...alignment.MRsmall,
    },

    buttonContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    },
    deleteButton: {
      display: 'flex',
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'center',
      alignItems: 'center',
      padding: scale(10),
      borderRadius: scale(6),
      backgroundColor: theme.Pink.deleteButton
    },
    deleteButtonText: {
      color: 'white',
      fontSize: scale(18),
      fontWeight: '600'
    },
    versionContainer: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
      ...alignment.MTlarge
    },
    modalContainer: {
      width: '100%',
      backgroundColor: props !== null ? props.themeBackground : '#FFF',
      borderRadius: verticalScale(4),
      ...alignment.Plarge,
      borderColor: props !== null ? props.gray200 : '#E5E7EB',
      borderWidth:scale(1),
      borderRadius:scale(10)

    },
    radioContainer: {
      width: '100%',
      backgroundColor: props !== null ? props.themeBackground : '#FFF',
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      ...alignment.PTxSmall,
      ...alignment.PBxSmall
    },
    modalButtonsContainer: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'flex-end'
    },
    modalButtons: {
      ...alignment.Msmall,
      marginBottom: 0,
      ...alignment.PTxSmall,
      ...alignment.PBxSmall
    },
    checkboxSettings: {
      marginBottom: scale(10),
       alignItems: 'center'
    },
    legalView: {
      ...alignment.MTmedium,
    },
    containerButton: {
      backgroundColor: props !== null ? props.themeBackground : 'transparent',
      width: '90%',
      height: scale(40),
      bottom: verticalScale(0),
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      ...alignment.MTmedium,
      ...alignment.PBlarge
    },
    addButton: {
      backgroundColor: props !== null ? props.color3 : 'transparent',
      borderWidth: 2,
      borderColor: props !== null ? props.red600 : '#DC2626',
      width: '100%',
      height: scale(40),
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center'
    },
    contentContainer: {
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    line: {
      height: 0.5,
      backgroundColor: props !== null ? props.borderBottomColor : '#f9f9f9',
    },
    padding: {
      ...alignment.Pmedium
    },
    flexRow: {
      display: 'flex',
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between'
    },
    linkContainer: {
      flex: 1,
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      ...alignment.MTsmall
    },
    leftContainer: {
      display: 'flex',
      flexDirection: props?.isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: scale(5),
    },
  })
export default styles
