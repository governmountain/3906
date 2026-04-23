<template>
  <div class="app">
    <header class="app-header">
      <div class="app-header-content">
        <div class="app-header-left">
          <h1 class="app-title">{{ t('example.title') }}</h1>
          <p class="app-subtitle">{{ t('example.subtitle') }}</p>
        </div>
        <div class="app-header-right">
          <div class="language-switcher">
            <div class="language-mode">
              <span class="language-mode-label">{{ t('example.language.current') }}</span>
              <span class="language-mode-value">{{ languageLabel }}</span>
            </div>
            <div class="language-buttons">
              <uc-button
                :type="currentLocale === 'zh-CN' ? 'primary' : 'default'"
                size="small"
                @click="handleLanguageChange('zh-CN')"
              >
                🇨🇳 简体中文
              </uc-button>
              <uc-button
                :type="currentLocale === 'en-US' ? 'primary' : 'default'"
                size="small"
                @click="handleLanguageChange('en-US')"
              >
                🇺🇸 English
              </uc-button>
            </div>
          </div>
          
          <div class="theme-switcher">
            <div class="theme-mode">
              <span class="theme-mode-label">{{ t('example.theme.currentMode') }}</span>
              <span class="theme-mode-value">{{ themeModeLabel }}</span>
            </div>
            <div class="theme-buttons">
              <uc-button
                :type="mode === 'light' ? 'primary' : 'default'"
                size="small"
                @click="handleThemeModeChange('light')"
              >
                🌞 {{ t('example.theme.light') }}
              </uc-button>
              <uc-button
                :type="mode === 'dark' ? 'primary' : 'default'"
                size="small"
                @click="handleThemeModeChange('dark')"
              >
                🌙 {{ t('example.theme.dark') }}
              </uc-button>
              <uc-button
                :type="mode === 'auto' ? 'primary' : 'default'"
                size="small"
                @click="handleThemeModeChange('auto')"
              >
                🔄 {{ t('example.theme.auto') }}
              </uc-button>
              <uc-button
                type="warning"
                size="small"
                @click="handleThemeToggle"
              >
                ⚡ {{ t('example.theme.quickSwitch') }}
              </uc-button>
            </div>
          </div>
        </div>
      </div>
    </header>
    
    <main class="app-main">
      <section class="demo-section">
        <h2 class="demo-title">
          {{ t('example.demo.buttonType') }}
          <span class="demo-badge" :class="{ 'demo-badge--dark': isDark }">
            {{ isDark ? t('example.theme.badge.dark') : t('example.theme.badge.light') }}
          </span>
        </h2>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.buttonType') }}</h3>
          <div class="demo-row">
            <uc-button type="primary">{{ t('example.button.primary') }}</uc-button>
            <uc-button type="success">{{ t('example.button.success') }}</uc-button>
            <uc-button type="warning">{{ t('example.button.warning') }}</uc-button>
            <uc-button type="danger">{{ t('example.button.danger') }}</uc-button>
            <uc-button type="info">{{ t('example.button.info') }}</uc-button>
            <uc-button type="default">{{ t('example.button.default') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.plainButton') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" plain>{{ t('example.button.plain') }}</uc-button>
            <uc-button type="success" plain>{{ t('example.button.success') }}</uc-button>
            <uc-button type="warning" plain>{{ t('example.button.warning') }}</uc-button>
            <uc-button type="danger" plain>{{ t('example.button.danger') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.textButton') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" text>{{ t('example.button.text') }}</uc-button>
            <uc-button type="success" text>{{ t('example.button.success') }}</uc-button>
            <uc-button type="danger" text>{{ t('example.button.danger') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.buttonSize') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" size="large">{{ t('example.button.large') }}</uc-button>
            <uc-button type="primary" size="normal">{{ t('example.button.normal') }}</uc-button>
            <uc-button type="primary" size="small">{{ t('example.button.small') }}</uc-button>
            <uc-button type="primary" size="mini">{{ t('example.button.mini') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.disabledState') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" disabled>{{ t('example.button.disabled') }}</uc-button>
            <uc-button type="success" disabled>{{ t('example.button.disabled') }}</uc-button>
            <uc-button type="primary" plain disabled>{{ t('example.button.disabled') }}</uc-button>
            <uc-button type="primary" text disabled>{{ t('example.button.disabled') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.loadingState') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" loading>{{ t('example.button.loading') }}</uc-button>
            <uc-button type="success" loading :loading-text="t('example.button.loadingText')">
              {{ t('example.button.loading') }}
            </uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.buttonShape') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" square>{{ t('example.button.square') }}</uc-button>
            <uc-button type="primary" round>{{ t('example.button.round') }}</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.blockButton') }}</h3>
          <uc-button type="primary" block>{{ t('example.button.block') }}</uc-button>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.customColor') }}</h3>
          <div class="demo-row">
            <uc-button color="#7232dd">{{ t('example.button.customColor') }}</uc-button>
            <uc-button color="#7232dd" plain>{{ t('example.button.customColor') }}</uc-button>
            <uc-button color="linear-gradient(to right, #ff6034, #ee0a24)">
              {{ t('example.button.gradient') }}
            </uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">{{ t('example.demo.dashedBorder') }}</h3>
          <div class="demo-row">
            <uc-button type="primary" dashed plain>{{ t('example.button.dashed') }}</uc-button>
            <uc-button type="default" dashed>{{ t('example.button.dashed') }}</uc-button>
          </div>
        </div>
      </section>
    </main>
    
    <footer class="app-footer">
      <p>{{ t('example.footer.platform') }}</p>
      <p>{{ t('example.footer.tech') }}</p>
      <p class="theme-info">
        {{ t('example.footer.themeInfo.system') }}
        {{ systemTheme === 'dark' ? '🌙 ' + t('example.footer.themeInfo.dark') : '🌞 ' + t('example.footer.themeInfo.light') }}
        |
        {{ t('example.footer.themeInfo.active') }}
        {{ currentTheme === 'dark' ? '🌙 ' + t('example.footer.themeInfo.dark') : '🌞 ' + t('example.footer.themeInfo.light') }}
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useTheme } from '@/composables'
import { useLocale, type Locale } from '@/hooks'

const {
  mode,
  currentTheme,
  isDark,
  setMode,
  toggle: toggleTheme,
  initTheme,
  systemTheme
} = useTheme({
  initialMode: 'light'
})

const {
  currentLocale,
  t,
  setLocale
} = useLocale({
  initialLocale: 'zh-CN'
})

const themeModeLabel = computed(() => {
  const labels: Record<string, string> = {
    light: t('example.theme.light'),
    dark: t('example.theme.dark'),
    auto: t('example.theme.auto')
  }
  return labels[mode.value] || t('example.theme.light')
})

const languageLabel = computed(() => {
  const labels: Record<string, string> = {
    'zh-CN': t('example.language.zhCN'),
    'en-US': t('example.language.enUS')
  }
  return labels[currentLocale.value] || t('example.language.zhCN')
})

const handleThemeModeChange = (newMode: 'light' | 'dark' | 'auto') => {
  setMode(newMode)
}

const handleThemeToggle = () => {
  toggleTheme()
}

const handleLanguageChange = (locale: Locale) => {
  setLocale(locale)
}

onMounted(() => {
  initTheme()
})
</script>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  background-color: var(--uc-background);
  transition: background-color var(--uc-duration-base) var(--uc-ease-in-out);
}

.app-header {
  padding: 32px 24px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--uc-white);
  
  :global(.dark) &,
  :global(.uc-theme-dark) & {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  }
}

.app-header-content {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
  flex-wrap: wrap;
}

.app-header-left {
  flex: 1;
  min-width: 280px;
}

.app-header-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 320px;
}

.app-title {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: var(--uc-font-weight-bold);
  text-align: left;
}

.app-subtitle {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
  text-align: left;
}

.language-switcher,
.theme-switcher {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: var(--uc-radius-lg);
  padding: 16px;
  
  :global(.dark) &,
  :global(.uc-theme-dark) & {
    background: rgba(0, 0, 0, 0.2);
  }
}

.language-mode,
.theme-mode {
  margin-bottom: 12px;
  text-align: left;
}

.language-mode-label,
.theme-mode-label {
  font-size: 12px;
  opacity: 0.8;
}

.language-mode-value,
.theme-mode-value {
  font-size: 12px;
  font-weight: var(--uc-font-weight-bold);
}

.language-buttons,
.theme-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.app-main {
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
}

.demo-section {
  background-color: var(--uc-card-background);
  border-radius: var(--uc-radius-lg);
  padding: 24px;
  box-shadow: var(--uc-box-shadow-light);
  border: 1px solid var(--uc-card-border-color);
  transition: all var(--uc-duration-base) var(--uc-ease-in-out);
}

.demo-title {
  margin: 0 0 24px;
  font-size: 20px;
  font-weight: var(--uc-font-weight-bold);
  color: var(--uc-text-color);
  padding-bottom: 16px;
  border-bottom: 1px solid var(--uc-border-color);
  display: flex;
  align-items: center;
  gap: 12px;
}

.demo-badge {
  font-size: 12px;
  font-weight: var(--uc-font-weight-normal);
  color: #52c41a;
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: var(--uc-radius-sm);
  padding: 2px 8px;
  
  &--dark {
    color: #1890ff;
    background: #e6f7ff;
    border-color: #91d5ff;
  }
}

.demo-group {
  margin-bottom: 32px;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.demo-group-title {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: var(--uc-font-weight-medium);
  color: var(--uc-text-color-2);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.app-footer {
  padding: 40px 24px;
  text-align: center;
  color: var(--uc-text-color-3);
  font-size: 14px;
  transition: color var(--uc-duration-base) var(--uc-ease-in-out);
  
  p {
    margin: 8px 0;
  }
}

.theme-info {
  font-size: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--uc-border-color);
  opacity: 0.8;
}

@media (max-width: 768px) {
  .app-header-content {
    flex-direction: column;
    align-items: stretch;
  }
  
  .app-header-left,
  .app-header-right {
    min-width: unset;
  }
  
  .app-title,
  .app-subtitle {
    text-align: center;
  }
  
  .language-buttons,
  .theme-buttons {
    justify-content: center;
  }
  
  .language-mode,
  .theme-mode {
    text-align: center;
  }
}
</style>
