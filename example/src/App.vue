<template>
  <div class="app">
    <header class="app-header">
      <div class="app-header-content">
        <div>
          <h1 class="app-title">uni-components</h1>
          <p class="app-subtitle">基于 Vue3 + TypeScript 的 uni-app 组件库</p>
        </div>
        <div class="theme-switcher">
          <div class="theme-mode">
            <span class="theme-mode-label">当前模式：</span>
            <span class="theme-mode-value">{{ modeLabel }}</span>
          </div>
          <div class="theme-buttons">
            <uc-button
              :type="mode === 'light' ? 'primary' : 'default'"
              size="small"
              @click="setMode('light')"
            >
              🌞 浅色
            </uc-button>
            <uc-button
              :type="mode === 'dark' ? 'primary' : 'default'"
              size="small"
              @click="setMode('dark')"
            >
              🌙 深色
            </uc-button>
            <uc-button
              :type="mode === 'auto' ? 'primary' : 'default'"
              size="small"
              @click="setMode('auto')"
            >
              🔄 跟随系统
            </uc-button>
            <uc-button
              type="warning"
              size="small"
              @click="toggle"
            >
              快速切换
            </uc-button>
          </div>
        </div>
      </div>
    </header>
    
    <main class="app-main">
      <section class="demo-section">
        <h2 class="demo-title">
          Button 按钮
          <span class="demo-badge" :class="{ 'demo-badge--dark': isDark }">
            {{ isDark ? '暗黑模式' : '浅色模式' }}
          </span>
        </h2>
        
        <div class="demo-group">
          <h3 class="demo-group-title">按钮类型</h3>
          <div class="demo-row">
            <uc-button type="primary">主要按钮</uc-button>
            <uc-button type="success">成功按钮</uc-button>
            <uc-button type="warning">警告按钮</uc-button>
            <uc-button type="danger">危险按钮</uc-button>
            <uc-button type="info">信息按钮</uc-button>
            <uc-button type="default">默认按钮</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">朴素按钮</h3>
          <div class="demo-row">
            <uc-button type="primary" plain>朴素按钮</uc-button>
            <uc-button type="success" plain>成功按钮</uc-button>
            <uc-button type="warning" plain>警告按钮</uc-button>
            <uc-button type="danger" plain>危险按钮</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">文字按钮</h3>
          <div class="demo-row">
            <uc-button type="primary" text>文字按钮</uc-button>
            <uc-button type="success" text>成功按钮</uc-button>
            <uc-button type="danger" text>危险按钮</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">按钮尺寸</h3>
          <div class="demo-row">
            <uc-button type="primary" size="large">大号按钮</uc-button>
            <uc-button type="primary" size="normal">普通按钮</uc-button>
            <uc-button type="primary" size="small">小型按钮</uc-button>
            <uc-button type="primary" size="mini">迷你按钮</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">禁用状态</h3>
          <div class="demo-row">
            <uc-button type="primary" disabled>禁用状态</uc-button>
            <uc-button type="success" disabled>禁用状态</uc-button>
            <uc-button type="primary" plain disabled>禁用状态</uc-button>
            <uc-button type="primary" text disabled>禁用状态</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">加载状态</h3>
          <div class="demo-row">
            <uc-button type="primary" loading>加载中</uc-button>
            <uc-button type="success" loading loading-text="加载中...">加载中</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">按钮形状</h3>
          <div class="demo-row">
            <uc-button type="primary" square>方形按钮</uc-button>
            <uc-button type="primary" round>圆角按钮</uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">块级按钮</h3>
          <uc-button type="primary" block>块级按钮</uc-button>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">自定义颜色</h3>
          <div class="demo-row">
            <uc-button color="#7232dd">单色按钮</uc-button>
            <uc-button color="#7232dd" plain>单色按钮</uc-button>
            <uc-button color="linear-gradient(to right, #ff6034, #ee0a24)">
              渐变色按钮
            </uc-button>
          </div>
        </div>
        
        <div class="demo-group">
          <h3 class="demo-group-title">虚线边框</h3>
          <div class="demo-row">
            <uc-button type="primary" dashed plain>虚线按钮</uc-button>
            <uc-button type="default" dashed>虚线按钮</uc-button>
          </div>
        </div>
      </section>
    </main>
    
    <footer class="app-footer">
      <p>支持平台：APP、H5、微信小程序、支付宝小程序、钉钉小程序</p>
      <p>技术栈：Vue 3 + TypeScript + Vite</p>
      <p class="theme-info">
        系统主题：{{ systemTheme === 'dark' ? '🌙 深色' : '🌞 浅色' }} |
        生效主题：{{ currentTheme === 'dark' ? '🌙 深色' : '🌞 浅色' }}
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useTheme } from '@/composables'

const {
  mode,
  currentTheme,
  isDark,
  isLight,
  setMode,
  toggle,
  initTheme,
  systemTheme
} = useTheme({
  initialMode: 'light'
})

const modeLabel = computed(() => {
  const labels: Record<string, string> = {
    light: '浅色模式',
    dark: '深色模式',
    auto: '跟随系统'
  }
  return labels[mode.value] || '浅色模式'
})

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
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  flex-wrap: wrap;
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

.theme-mode {
  margin-bottom: 12px;
  text-align: left;
}

.theme-mode-label {
  font-size: 12px;
  opacity: 0.8;
}

.theme-mode-value {
  font-size: 12px;
  font-weight: var(--uc-font-weight-bold);
}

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

@media (max-width: 640px) {
  .app-header-content {
    flex-direction: column;
    align-items: stretch;
  }
  
  .app-title,
  .app-subtitle {
    text-align: center;
  }
  
  .theme-buttons {
    justify-content: center;
  }
  
  .theme-mode {
    text-align: center;
  }
}
</style>
