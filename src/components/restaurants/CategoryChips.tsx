import { Pressable, ScrollView, StyleSheet, Text } from 'react-native'
import { categories } from '@/data'
import { colors } from '@/theme/colors'

type CategoryChipsProps = {
  selectedSlug: string
  onSelect: (slug: string) => void
}

export function CategoryChips({ selectedSlug, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map((cat) => {
        const active = cat.slug === selectedSlug
        return (
          <Pressable
            key={cat.id}
            onPress={() => onSelect(cat.slug)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {cat.label}
            </Text>
          </Pressable>
        )
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.brandMuted,
    borderColor: colors.brand,
  },
  label: {
    color: colors.foregroundMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  labelActive: {
    color: colors.brandLight,
    fontWeight: '600',
  },
})
