import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from 'react-native-vector-icons/Feather';

export const palette = {
  bg: '#fbfaff',
  surface: '#ffffff',
  text: '#11142d',
  muted: '#6b7280',
  soft: '#f4f2fb',
  line: '#e7e3f1',
  primary: '#6f36df',
  primaryDark: '#5a27ce',
  primarySoft: '#eee7ff',
  blueSoft: '#dceeff',
  success: '#31c66b',
  warning: '#fb8a24',
  danger: '#ff4d57',
  darkBg: '#11172a',
  darkPanel: '#1c2438',
  darkPanelSoft: '#242d45',
  darkText: '#f8fbff',
  darkMuted: '#a6afc4',
};

export const shadow = {
  shadowColor: '#5f35d2',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.12,
  shadowRadius: 18,
  elevation: 8,
};

type ScreenProps = {
  children: React.ReactNode;
  dark?: boolean;
  padded?: boolean;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, dark, padded = true, scroll, contentStyle }: ScreenProps) {
  const backgroundColor = dark ? palette.darkBg : palette.bg;
  const innerStyle = [padded && styles.screenPadding, contentStyle];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.scrollContent, innerStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screen, innerStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

type HeaderProps = {
  title?: string;
  onBack?: () => void;
  right?: string;
  rightIcon?: IconName;
  dark?: boolean;
  titleStyle?: StyleProp<TextStyle>;
};

type IconName = React.ComponentProps<typeof Feather>['name'];

export function Header({ title, onBack, right, rightIcon, dark, titleStyle }: HeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable style={styles.headerIcon} onPress={onBack}>
        {onBack ? (
          <Feather name="chevron-left" size={30} color={dark ? palette.darkText : palette.text} />
        ) : null}
      </Pressable>
      {title ? <Text style={[styles.headerTitle, dark && styles.darkText, titleStyle]}>{title}</Text> : <View />}
      <View style={styles.headerIcon}>
        {rightIcon ? (
          <Feather name={rightIcon} size={22} color={dark ? palette.darkText : palette.text} />
        ) : right ? (
          <Text style={[styles.headerRight, dark && styles.darkText]}>{right}</Text>
        ) : null}
      </View>
    </View>
  );
}

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', style }: ButtonProps) {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  return (
    <Pressable
      style={[
        styles.button,
        isPrimary && styles.primaryButton,
        isOutline && styles.outlineButton,
        variant === 'ghost' && styles.ghostButton,
        style,
      ]}
      onPress={onPress}>
      <Text
        style={[
          styles.buttonText,
          isPrimary && styles.primaryButtonText,
          isOutline && styles.outlineButtonText,
          variant === 'ghost' && styles.ghostButtonText,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

type FieldProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  right?: IconName;
  multiline?: boolean;
  disabled?: boolean;
};

export function Field({ label, placeholder, value, right, multiline, disabled }: FieldProps) {
  return (
    <View style={styles.fieldWrap}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <View style={[styles.inputBox, multiline && styles.inputArea, disabled && styles.disabledInput]}>
        <TextInput
          editable={false}
          multiline={multiline}
          placeholder={placeholder}
          placeholderTextColor="#a7adbd"
          style={[styles.inputText, multiline && styles.inputTextArea]}
          value={value}
        />
        {right ? <Feather name={right} size={18} color={palette.text} style={styles.inputRight} /> : null}
      </View>
    </View>
  );
}

export function DividerText({ label }: { label: string }) {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>{label}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

export function GoogleButton() {
  return (
    <Pressable style={styles.googleButton}>
      <Text style={styles.googleG}>G</Text>
      <Text style={styles.googleText}>Continue with Google</Text>
    </Pressable>
  );
}

export function LogoMark({ large }: { large?: boolean }) {
  return (
    <View style={[styles.logoMark, large && styles.logoMarkLarge]}>
      <View style={[styles.logoCircle, large && styles.logoCircleLarge]}>
        <Feather name="check" size={large ? 38 : 32} color={palette.primary} />
      </View>
    </View>
  );
}

export function AuthFooter({
  text,
  action,
  onPress,
}: {
  text: string;
  action: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.authFooter}>
      <Text style={styles.authFooterText}>{text} </Text>
      <Pressable onPress={onPress}>
        <Text style={styles.authFooterLink}>{action}</Text>
      </Pressable>
    </View>
  );
}

export function SearchBar({ dark }: { dark?: boolean }) {
  return (
    <View style={[styles.searchBar, dark && styles.darkSearchBar]}>
      <Feather name="search" size={17} color={dark ? palette.darkMuted : '#8d94a6'} style={styles.searchIcon} />
      <Text style={[styles.searchText, dark && styles.darkMuted]}>Search tasks...</Text>
    </View>
  );
}

export function FilterButton({ onPress, dark }: { onPress?: () => void; dark?: boolean }) {
  return (
    <Pressable style={[styles.filterButton, dark && styles.darkFilterButton]} onPress={onPress}>
      <Feather name="sliders" size={19} color={dark ? palette.darkText : palette.text} />
    </Pressable>
  );
}

export function Pill({
  label,
  active,
  dark,
}: {
  label: string;
  active?: boolean;
  dark?: boolean;
}) {
  return (
    <View style={[styles.pill, dark && styles.darkPill, active && styles.activePill]}>
      <Text style={[styles.pillText, dark && styles.darkMuted, active && styles.activePillText]}>{label}</Text>
    </View>
  );
}

type TaskCardProps = {
  title: string;
  subtitle: string;
  time: string;
  color?: string;
  checked?: boolean;
  starred?: boolean;
  dark?: boolean;
  onPress?: () => void;
};

export function TaskCard({
  title,
  subtitle,
  time,
  color = palette.primary,
  checked,
  starred,
  dark,
  onPress,
}: TaskCardProps) {
  return (
    <Pressable style={[styles.taskCard, dark && styles.darkTaskCard]} onPress={onPress}>
      <View style={[styles.taskStatus, { borderColor: color }, checked && { backgroundColor: color }]}>
        {checked ? <Feather name="check" size={12} color="#ffffff" /> : null}
      </View>
      <View style={styles.taskCopy}>
        <Text style={[styles.taskTitle, dark && styles.darkText]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.taskSubtitle, dark && styles.darkMuted]} numberOfLines={1}>
          {subtitle}
        </Text>
        <Text style={[styles.taskTime, dark && styles.darkMuted]}>{time}</Text>
      </View>
      <Feather name="star" size={18} color={starred ? palette.primary : '#b8bfce'} style={styles.star} />
    </Pressable>
  );
}

export function FloatingAddButton({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable style={styles.fab} onPress={onPress}>
      <Text style={styles.fabText}>+</Text>
    </Pressable>
  );
}

export function BottomTabs({
  active,
  dark,
  onTasks,
  onProfile,
}: {
  active: 'tasks' | 'profile';
  dark?: boolean;
  onTasks?: () => void;
  onProfile?: () => void;
}) {
  return (
    <View style={[styles.bottomTabs, dark && styles.darkBottomTabs]}>
      <Pressable style={styles.bottomTab} onPress={onTasks}>
        <Feather name="list" size={21} color={active === 'tasks' ? palette.primary : '#8f96aa'} style={styles.bottomIcon} />
        <Text style={[styles.bottomText, dark && styles.darkMuted, active === 'tasks' && styles.activeBottomText]}>
          Tasks
        </Text>
      </Pressable>
      <Pressable style={styles.bottomTab} onPress={onProfile}>
        <Feather name="user" size={21} color={active === 'profile' ? palette.primary : '#8f96aa'} style={styles.bottomIcon} />
        <Text style={[styles.bottomText, dark && styles.darkMuted, active === 'profile' && styles.activeBottomText]}>
          Profile
        </Text>
      </Pressable>
    </View>
  );
}

export function Avatar({ size = 62, editable }: { size?: number; editable?: boolean }) {
  return (
    <View style={[styles.avatarWrap, { width: size, height: size, borderRadius: size / 2 }]}>
      <View style={[styles.avatar, { width: size - 6, height: size - 6, borderRadius: (size - 6) / 2 }]}>
        <Text style={[styles.avatarText, { fontSize: Math.max(15, size * 0.26) }]}>AJ</Text>
      </View>
      {editable ? (
        <View style={styles.avatarEdit}>
          <Feather name="edit-2" size={13} color={palette.primary} />
        </View>
      ) : null}
    </View>
  );
}

export function Chip({
  label,
  color,
  selected,
}: {
  label: string;
  color: string;
  selected?: boolean;
}) {
  return (
    <View style={[styles.chip, selected && { borderColor: color, backgroundColor: `${color}10` }]}>
      <View style={[styles.chipDot, { backgroundColor: color }]} />
      <Text style={[styles.chipText, selected && { color }]}>{label}</Text>
    </View>
  );
}

export function SelectBox({
  label,
  value,
  dot,
  icon = 'chevron-down',
}: {
  label: string;
  value: string;
  dot?: string;
  icon?: IconName;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.selectBox}>
        {dot ? <View style={[styles.selectDot, { backgroundColor: dot }]} /> : null}
        <Text style={[styles.selectValue, !value && styles.placeholderText]}>{value || 'Select category'}</Text>
        <Feather name={icon} size={17} color={palette.text} style={styles.selectIcon} />
      </View>
    </View>
  );
}

export function InfoRow({
  icon,
  label,
  value,
  accent,
}: {
  icon: IconName;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Feather name={icon} size={17} color={palette.text} style={styles.infoIcon} />
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, accent && { color: accent }]}>{value}</Text>
    </View>
  );
}

export function SettingRow({
  icon,
  title,
  value,
  danger,
  onPress,
}: {
  icon: IconName;
  title: string;
  value?: string;
  danger?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable style={styles.settingRow} onPress={onPress}>
      <Feather name={icon} size={18} color={danger ? palette.danger : palette.text} style={styles.settingIcon} />
      <Text style={[styles.settingTitle, danger && styles.dangerText]}>{title}</Text>
      {value ? <Text style={styles.settingValue}>{value}</Text> : null}
      {!danger ? <Feather name="chevron-right" size={20} color="#9aa0af" /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  screenPadding: {
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 28,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  headerIcon: {
    alignItems: 'center',
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  headerTitle: {
    color: palette.text,
    fontSize: 17,
    fontWeight: '800',
  },
  headerRight: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    height: 52,
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: palette.primary,
    ...shadow,
  },
  outlineButton: {
    backgroundColor: palette.surface,
    borderColor: palette.primary,
    borderWidth: 1.5,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '800',
  },
  primaryButtonText: {
    color: '#ffffff',
  },
  outlineButtonText: {
    color: palette.primary,
  },
  ghostButtonText: {
    color: palette.primary,
  },
  fieldWrap: {
    marginBottom: 18,
  },
  fieldLabel: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  inputBox: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: '#d9ddeb',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
    paddingHorizontal: 14,
  },
  inputArea: {
    alignItems: 'flex-start',
    height: 98,
    paddingTop: 12,
  },
  disabledInput: {
    backgroundColor: '#eef0f5',
  },
  inputText: {
    color: palette.text,
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    padding: 0,
  },
  inputTextArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  inputRight: {
    marginLeft: 8,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 18,
  },
  dividerLine: {
    backgroundColor: palette.line,
    flex: 1,
    height: 1,
  },
  dividerText: {
    color: '#9aa0af',
    fontSize: 12,
    marginHorizontal: 16,
  },
  googleButton: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: '#dfe3ee',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    justifyContent: 'center',
  },
  googleG: {
    color: '#4285f4',
    fontSize: 21,
    fontWeight: '900',
    marginRight: 14,
  },
  googleText: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '800',
  },
  logoMark: {
    alignItems: 'center',
    backgroundColor: palette.primary,
    borderRadius: 18,
    height: 82,
    justifyContent: 'center',
    width: 82,
    ...shadow,
  },
  logoMarkLarge: {
    borderRadius: 24,
    height: 94,
    width: 94,
  },
  logoCircle: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 25,
    height: 50,
    justifyContent: 'center',
    width: 50,
  },
  logoCircleLarge: {
    borderRadius: 29,
    height: 58,
    width: 58,
  },
  authFooter: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  authFooterText: {
    color: palette.text,
    fontSize: 13,
  },
  authFooterLink: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  searchBar: {
    alignItems: 'center',
    backgroundColor: '#f1f3f8',
    borderRadius: 12,
    flexDirection: 'row',
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
  },
  darkSearchBar: {
    backgroundColor: palette.darkPanel,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchText: {
    color: '#8d94a6',
    fontSize: 12,
  },
  filterButton: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: '#dfe3ee',
    borderRadius: 12,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    marginLeft: 12,
    width: 44,
  },
  darkFilterButton: {
    backgroundColor: palette.darkPanel,
    borderColor: '#2c3651',
  },
  pill: {
    alignItems: 'center',
    backgroundColor: '#edf0f7',
    borderRadius: 8,
    height: 36,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  darkPill: {
    backgroundColor: palette.darkPanel,
  },
  activePill: {
    backgroundColor: palette.primary,
  },
  pillText: {
    color: '#3d4354',
    fontSize: 12,
    fontWeight: '700',
  },
  activePillText: {
    color: '#ffffff',
  },
  taskCard: {
    alignItems: 'flex-start',
    backgroundColor: palette.surface,
    borderColor: '#e6e8f0',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 78,
    padding: 14,
  },
  darkTaskCard: {
    backgroundColor: palette.darkPanel,
    borderColor: '#26304a',
  },
  taskStatus: {
    alignItems: 'center',
    borderRadius: 9,
    borderWidth: 2,
    height: 18,
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
    width: 18,
  },
  taskCopy: {
    flex: 1,
  },
  taskTitle: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 4,
  },
  taskSubtitle: {
    color: palette.muted,
    fontSize: 11,
    marginBottom: 8,
  },
  taskTime: {
    color: palette.text,
    fontSize: 11,
  },
  star: {
    marginLeft: 8,
  },
  fab: {
    alignItems: 'center',
    backgroundColor: palette.primary,
    borderRadius: 28,
    bottom: 70,
    height: 56,
    justifyContent: 'center',
    position: 'absolute',
    right: 22,
    width: 56,
    ...shadow,
  },
  fabText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '300',
    lineHeight: 38,
  },
  bottomTabs: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderTopColor: '#edf0f7',
    borderTopWidth: 1,
    bottom: 0,
    flexDirection: 'row',
    height: 70,
    justifyContent: 'space-around',
    left: 0,
    paddingBottom: 8,
    position: 'absolute',
    right: 0,
  },
  darkBottomTabs: {
    backgroundColor: palette.darkBg,
    borderTopColor: '#26304a',
  },
  bottomTab: {
    alignItems: 'center',
    flex: 1,
  },
  bottomIcon: {
    marginBottom: 3,
  },
  bottomText: {
    color: '#7a8194',
    fontSize: 11,
    fontWeight: '700',
  },
  activeBottomText: {
    color: palette.primary,
  },
  avatarWrap: {
    alignItems: 'center',
    borderColor: palette.primary,
    borderWidth: 2,
    justifyContent: 'center',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#f3d6c7',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#26304a',
    fontWeight: '900',
  },
  avatarEdit: {
    alignItems: 'center',
    backgroundColor: '#dcd0ff',
    borderColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 2,
    bottom: -2,
    height: 28,
    justifyContent: 'center',
    position: 'absolute',
    right: -4,
    width: 28,
  },
  chip: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: '#dfe3ee',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    height: 40,
    justifyContent: 'center',
    marginRight: 10,
  },
  chipDot: {
    borderRadius: 4,
    height: 8,
    marginRight: 8,
    width: 8,
  },
  chipText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  selectBox: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: '#d9ddeb',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    paddingHorizontal: 14,
  },
  selectDot: {
    borderRadius: 5,
    height: 10,
    marginRight: 10,
    width: 10,
  },
  selectValue: {
    color: palette.text,
    flex: 1,
    fontSize: 13,
  },
  placeholderText: {
    color: '#a7adbd',
  },
  selectIcon: {
    marginLeft: 8,
  },
  infoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 20,
  },
  infoIcon: {
    marginRight: 14,
    width: 16,
  },
  infoLabel: {
    color: palette.text,
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
  },
  infoValue: {
    color: palette.text,
    fontSize: 12,
  },
  settingRow: {
    alignItems: 'center',
    borderBottomColor: '#edf0f7',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
  },
  settingIcon: {
    marginRight: 16,
    width: 20,
  },
  settingTitle: {
    color: palette.text,
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  settingValue: {
    color: '#9aa0af',
    fontSize: 12,
    marginRight: 8,
  },
  dangerText: {
    color: '#ff3948',
  },
  darkText: {
    color: palette.darkText,
  },
  darkMuted: {
    color: palette.darkMuted,
  },
});
