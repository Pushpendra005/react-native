declare module 'react-native-vector-icons/Feather' {
  import type { ComponentType } from 'react';
  import type { TextProps } from 'react-native';

  export type FeatherIconName =
    | 'calendar'
    | 'check'
    | 'chevron-down'
    | 'chevron-left'
    | 'chevron-right'
    | 'clock'
    | 'edit-2'
    | 'eye'
    | 'file-text'
    | 'flag'
    | 'help-circle'
    | 'info'
    | 'list'
    | 'lock'
    | 'log-out'
    | 'moon'
    | 'more-vertical'
    | 'search'
    | 'sliders'
    | 'star'
    | 'tag'
    | 'user'
    | 'zap';

  export type FeatherIconProps = TextProps & {
    name: FeatherIconName;
    size?: number;
    color?: string;
  };

  const Feather: ComponentType<FeatherIconProps>;

  export default Feather;
}
