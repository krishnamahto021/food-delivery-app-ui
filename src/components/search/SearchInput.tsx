import FontAwesome from '@expo/vector-icons/FontAwesome'
import { StyleSheet, TextInput, View } from 'react-native'
import { SEARCH_PLACEHOLDER } from '@/constants'
import { colors } from '@/theme/colors'

type SearchInputProps = {
  value: string
  onChangeText: (text: string) => void
  placeholder?: string
}

export function SearchInput({
  value,
  onChangeText,
  placeholder = SEARCH_PLACEHOLDER,
}: SearchInputProps) {
  return (
    <View style={styles.wrap}>
      <FontAwesome name="search" size={16} color={colors.foregroundMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.foregroundMuted}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    color: colors.foreground,
    fontSize: 15,
    padding: 0,
  },
})
