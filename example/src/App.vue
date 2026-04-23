<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">uni-components</h1>
      <p class="app-subtitle">基于 Vue3 + TypeScript 的 uni-app 组件库</p>
    </header>
    
    <main class="app-main">
      <section class="demo-section">
        <h2 class="demo-title">Button 按钮</h2>
        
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
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
</script>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  background-color: var(--uc-background);
}

.app-header {
  padding: 40px 24px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--uc-white);
}

.app-title {
  margin: 0 0 12px;
  font-size: 32px;
  font-weight: var(--uc-font-weight-bold);
}

.app-subtitle {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}

.app-main {
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
}

.demo-section {
  background-color: var(--uc-white);
  border-radius: var(--uc-radius-lg);
  padding: 24px;
  box-shadow: var(--uc-box-shadow-light);
}

.demo-title {
  margin: 0 0 24px;
  font-size: 20px;
  font-weight: var(--uc-font-weight-bold);
  color: var(--uc-text-color);
  padding-bottom: 16px;
  border-bottom: 1px solid var(--uc-border-color);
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
  
  p {
    margin: 8px 0;
  }
}
</style>
