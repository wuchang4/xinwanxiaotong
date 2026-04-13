// 皖校通 - 徽派古建筑主题校园服务APP
// 主题色系常量
export const HUI_THEME = {
  PRIMARY: '#5B7B7A',           // 马头墙青
  PRIMARY_LIGHT: '#7BA3A2',     // 浅青
  PRIMARY_DARK: '#3D5A59',      // 深青
  PRIMARY_BG: 'rgba(91, 123, 122, 0.08)',
  GRAY_DARK: '#3D3229',        // 徽墨深棕
  GRAY_MID: '#7A6F62',         // 灰棕
  GRAY_LIGHT: '#9B8E7E',       // 浅灰棕
  GRAY_BG: '#E8E0D4',          // 极浅灰棕
  BRICK_RED: '#B85C38',        // 砖红
  BRICK_RED_LIGHT: '#D4764E',
  BRICK_RED_BG: 'rgba(184, 92, 56, 0.08)',
  WOOD_GOLD: '#C89B3C',        // 原木黄
  WOOD_GOLD_LIGHT: '#D4B060',
  WOOD_GOLD_BG: 'rgba(200, 155, 60, 0.08)',
  BG: '#F7F3EE',               // 宣纸暖白
  BG_WARM: '#F0EAE0',          // 暖白二级
  CARD_BG: '#FFFFFF',          // 纯白卡片
  CARD_BG_WARM: '#FDF9F5',
  TEXT_PRIMARY: '#3D3229',      // 徽墨深棕
  TEXT_SECONDARY: '#7A6F62',
  TEXT_TERTIARY: '#9B8E7E',
  TEXT_INVERSE: '#FFFFFF',
  BORDER: '#E8E0D4',
  SEPARATOR: '#F0EAE0',
  SUCCESS: '#5B7B7A',
  WARNING: '#C89B3C',
  DANGER: '#B85C38',
  INFO: '#6B8FA0',
  LATTICE_BORDER: '#D4C8B8',   // 花窗边框
  LATTICE_BG: 'rgba(91, 123, 122, 0.04)',
  GRADIENT_START: '#3D5A59',
  GRADIENT_END: '#5B7B7A',
}

// 获取徽派阴影样式
export function getHuiShadowStyle(level = 1) {
  const shadows = {
    1: '0 2px 8px rgba(61, 50, 41, 0.06)',
    2: '0 4px 16px rgba(61, 50, 41, 0.08)',
    3: '0 8px 24px rgba(61, 50, 41, 0.12)',
  }
  return shadows[level] || shadows[1]
}

// 获取图标容器样式
export function getIconContainerStyle(color = HUI_THEME.PRIMARY, size = 40) {
  return {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color === HUI_THEME.PRIMARY
      ? HUI_THEME.PRIMARY_BG
      : color === HUI_THEME.BRICK_RED
        ? HUI_THEME.BRICK_RED_BG
        : HUI_THEME.WOOD_GOLD_BG,
  }
}

// 获取徽派标签样式
export function getHuiTagStyle(type = 'primary') {
  const styles = {
    primary: {
      color: HUI_THEME.PRIMARY,
      backgroundColor: HUI_THEME.PRIMARY_BG,
      borderColor: HUI_THEME.PRIMARY_LIGHT,
    },
    brick: {
      color: HUI_THEME.BRICK_RED,
      backgroundColor: HUI_THEME.BRICK_RED_BG,
      borderColor: HUI_THEME.BRICK_RED_LIGHT,
    },
    gold: {
      color: HUI_THEME.WOOD_GOLD,
      backgroundColor: HUI_THEME.WOOD_GOLD_BG,
      borderColor: HUI_THEME.WOOD_GOLD_LIGHT,
    },
  }
  return styles[type] || styles.primary
}

// 格式化日期
export function formatDate(date) {
  const d = date || new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// 获取星期几
export function getWeekDay(date) {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[(date || new Date()).getDay()]
}
