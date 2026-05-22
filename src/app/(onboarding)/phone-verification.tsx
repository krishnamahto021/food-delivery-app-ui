import { useRouter } from 'expo-router'
import { resetToMainApp } from '@/lib/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { setUserPhone, setUserVerified } from '../../storage/auth'
import { AppLogo } from '@/components/ui/AppLogo'
import { SafeScreen } from '@/components/ui/SafeScreen'
import { colors } from '../../theme/colors'

const generateDigits = (length: number) => {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('')
}

const PhoneVerificationScreen = () => {
  const router = useRouter()
  const [phoneNumber, setPhoneNumber] = useState(() => generateDigits(10))
  const [otpInput, setOtpInput] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [showOtpSection, setShowOtpSection] = useState(false)
  const [statusText, setStatusText] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [statusType, setStatusType] = useState<'neutral' | 'success' | 'error'>('neutral')

  const containerOpacity = useRef(new Animated.Value(0)).current
  const containerTranslateY = useRef(new Animated.Value(10)).current
  const otpCardOpacity = useRef(new Animated.Value(0)).current
  const otpCardTranslateY = useRef(new Animated.Value(8)).current

  const canSendOtp = phoneNumber.length === 10
  const canVerifyOtp = otpInput.length === 6
  const helperText = useMemo(() => {
    if (!showOtpSection) return 'Enter your 10-digit phone number.'
    return 'OTP has been auto-filled for your convenience.'
  }, [showOtpSection])

  useEffect(() => {
    Animated.parallel([
      Animated.timing(containerOpacity, {
        toValue: 1,
        duration: 360,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(containerTranslateY, {
        toValue: 0,
        duration: 360,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [containerOpacity, containerTranslateY])

  useEffect(() => {
    if (!showOtpSection) return

    otpCardOpacity.setValue(0)
    otpCardTranslateY.setValue(8)
    Animated.parallel([
      Animated.timing(otpCardOpacity, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(otpCardTranslateY, {
        toValue: 0,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [otpCardOpacity, otpCardTranslateY, showOtpSection])

  const onPhoneChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
    setPhoneNumber(digitsOnly)
    if (statusText) {
      setStatusText('')
      setStatusType('neutral')
    }
  }

  const onOtpChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6)
    setOtpInput(digitsOnly)
    if (statusText) {
      setStatusText('')
      setStatusType('neutral')
    }
  }

  const sendOtp = () => {
    if (!canSendOtp) {
      setStatusText('Please enter a valid 10-digit phone number.')
      setStatusType('error')
      return
    }

    const nextOtp = generateDigits(6)
    setGeneratedOtp(nextOtp)
    setOtpInput(nextOtp)
    setShowOtpSection(true)
    setStatusText(`OTP auto-filled for +91 ${phoneNumber}`)
    setStatusType('success')
  }

  const verifyOtp = () => {
    if (isVerifying) return

    if (!canVerifyOtp) {
      setStatusText('OTP should be 6 digits.')
      setStatusType('error')
      return
    }

    setIsVerifying(true)
    setStatusText('Verifying...')
    setStatusType('neutral')

    setTimeout(async () => {
      if (otpInput === generatedOtp) {
        setStatusText('Verification complete. You are all set.')
        setStatusType('success')
        await setUserPhone(phoneNumber)
        await setUserVerified()
        setTimeout(() => {
          resetToMainApp()
        }, 1000)
      } else {
        setStatusText('Incorrect OTP. Try again.')
        setStatusType('error')
      }
      setIsVerifying(false)
    }, 900)
  }

  return (
    <SafeScreen style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
        </View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: containerOpacity,
              transform: [{ translateY: containerTranslateY }],
            },
          ]}
        >
          <View style={styles.logoWrap}>
            <AppLogo size={72} />
          </View>
          <Text style={styles.title}>Phone verification</Text>
          <Text style={styles.subtitle}>
            Verify your mobile number to start ordering chai from nearby tapris.
          </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Phone number</Text>
          <TextInput
            keyboardType="number-pad"
            value={phoneNumber}
            onChangeText={onPhoneChange}
            placeholder="10-digit number"
            placeholderTextColor={colors.foregroundMuted}
            maxLength={10}
            style={styles.input}
          />

          <Pressable
            onPress={sendOtp}
            disabled={!canSendOtp}
            style={[styles.primaryButton, !canSendOtp && styles.disabledButton]}
          >
            <Text style={styles.primaryButtonText}>Send OTP</Text>
          </Pressable>
        </View>

        {showOtpSection && (
          <Animated.View
            style={[
              styles.card,
              {
                opacity: otpCardOpacity,
                transform: [{ translateY: otpCardTranslateY }],
              },
            ]}
          >
            <Text style={styles.label}>Demo OTP</Text>
            <View style={styles.otpRow}>
              <Text style={styles.demoOtp}>{generatedOtp}</Text>
            </View>

            <Text style={styles.label}>Enter OTP</Text>
            <TextInput
              keyboardType="number-pad"
              value={otpInput}
              onChangeText={onOtpChange}
              placeholder="6-digit OTP"
              placeholderTextColor={colors.foregroundMuted}
              maxLength={6}
              style={styles.input}
            />

            <Pressable
              onPress={verifyOtp}
              disabled={!canVerifyOtp || isVerifying}
              style={[
                styles.primaryButton,
                (!canVerifyOtp || isVerifying) && styles.disabledButton,
              ]}
            >
              <View style={styles.verifyButtonContent}>
                {isVerifying ? (
                  <ActivityIndicator size="small" color={colors.buttonText} />
                ) : null}
                <Text style={styles.primaryButtonText}>
                  {isVerifying ? 'Verifying...' : 'Verify OTP'}
                </Text>
              </View>
            </Pressable>
          </Animated.View>
        )}

          <Text style={styles.helperText}>{helperText}</Text>
        {!!statusText && (
          <Text
            style={[
              styles.statusText,
              statusType === 'success' && styles.statusSuccess,
              statusType === 'error' && styles.statusError,
            ]}
          >
            {statusText}
          </Text>
        )}
        </Animated.View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeScreen>
  )
}

export default PhoneVerificationScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  header: {
    marginBottom: 8,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 4,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  backText: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    gap: 14,
  },
  title: {
    color: colors.foreground,
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.foregroundMuted,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  otpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  label: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: colors.foreground,
    fontSize: 16,
    letterSpacing: 0.7,
  },
  primaryButton: {
    marginTop: 2,
    backgroundColor: colors.brand,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: colors.brandMuted,
  },
  primaryButtonText: {
    color: colors.buttonText,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  secondaryButtonText: {
    color: colors.foreground,
    fontSize: 13,
    fontWeight: '600',
  },
  verifyButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  demoOtp: {
    color: colors.brandLight,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 3,
  },
  helperText: {
    color: colors.foregroundMuted,
    fontSize: 13,
  },
  statusText: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '500',
  },
  statusSuccess: {
    color: colors.brandLight,
  },
  statusError: {
    color: colors.brand,
  },
})