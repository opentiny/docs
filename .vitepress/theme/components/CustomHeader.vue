<template>
  <header class="custom-header">
    <div class="header-container">
      <!-- 第一行：Logo + 搜索栏 + 工具按钮 -->
      <div class="header-top">
        <!-- Logo 区域 -->
        <div class="logo-section">
          <a href="/" class="logo-link">
            <img
              :src="
                isDark
                  ? `${prefix}images/logo-opentiny-next-text-dark.svg`
                  : `${prefix}images/logo-opentiny-next-text.svg`
              "
              alt="OpenTiny NEXT"
              class="logo-icon"
            />
            <span v-if="false" class="logo-text">{{ site.title }}</span>
          </a>
        </div>

        <!-- 中间：产品导航 Tab（独立列，保证相对视口严格居中） -->
        <div class="nav-section" ref="navSectionRef">
          <div class="nav-products">
            <TabNavigation
              :tabs="visibleProductTabs"
              :activeTab="activeProductTab"
              @tab-change="handleProductTabChange"
            />
            <div
              v-if="overflowProductTabs.length"
              class="nav-more"
              :class="{ 'is-open': moreOpen, 'is-active': moreContainsActive }"
              @mouseenter="openMore"
              @mouseleave="scheduleCloseMore"
            >
              <button type="button" class="nav-more-trigger" @click="toggleMore">
                <span>更多</span>
                <svg class="nav-more-caret" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 13.75L3.75 7.5L4.62 6.62L10 12L15.37 6.62L16.25 7.5L10 13.75Z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
          <div
            v-if="overflowProductTabs.length"
            v-show="moreOpen"
            ref="moreMenuRef"
            class="nav-more-menu"
            @mouseenter="openMore"
            @mouseleave="scheduleCloseMore"
          >
            <a
              v-for="tab in overflowProductTabs"
              :key="tab.key"
              :href="tab.link"
              class="nav-more-item"
              :class="{ 'is-active': tab.key === activeProductTab }"
              @click="handleProductTabChange(tab.key)"
            >
              <img v-if="tab.src" :src="tab.src" alt="" />
              <span>{{ tab.name }}</span>
            </a>
          </div>
        </div>

        <!-- 右侧工具栏 -->
        <div class="tools-section">
          <!-- 中央搜索栏 -->
          <button @click="openSearch" class="tool-button" title="Toggle theme">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <!-- OpenTiny 链接 -->
          <a href="https://opentiny.design" title="OpenTiny" class="home-link">
            <span>OpenTiny</span>
            <svg
              width="3"
              height="24"
              viewBox="0 -9 3 24"
              class="h-5 rotate-0 overflow-visible text-white/90"
            >
              <path
                d="M0 0L3 3L0 6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              ></path>
            </svg>
          </a>

          <!-- 主题切换 -->
          <button @click="toggleDark" class="tool-button" title="Toggle theme">
            <svg
              v-if="!isDark"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <svg
              v-else
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          </button>

          <!-- GitHub 链接 -->
          <a
            href="https://github.com/opentiny"
            target="_blank"
            rel="noopener noreferrer"
            class="tool-button"
            title="GitHub"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
          </a>
        </div>
      </div>

      <!-- 第二行：移动端 -->
      <div class="mb-container">
        <div class="mb-navbar">
          <div class="mb-logo">
            <a href="/" class="logo-link">
              <img
                :src="
                  isDark
                    ? `${prefix}images/logo-opentiny-next-text-dark.svg`
                    : `${prefix}images/logo-opentiny-next-text.svg`
                "
                alt="OpenTiny NEXT"
                class="logo-icon"
              />
              <span v-if="false" class="logo-text">{{ site.title }}</span>
            </a>
          </div>

          <div class="nav-buttons">
            <button class="nav-button" @click="openSearch">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button class="nav-button" @click="showModal = true">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- 第二行：主导航栏 -->
      <div class="header-bottom" v-if="showNavigation">
        <TabNavigation
          :tabs="navigationTabs"
          :activeTab="activeNavTab"
          @tab-change="handleNavTabChange"
          @tab-click="handleNavTabClick"
        />
      </div>
    </div>
  </header>
  <!-- 弹框 -->
  <div class="modal-overlay" v-if="showModal" @click="showModal = false">
    <div class="modal" @click.stop>
      <div class="modal-tabs">
        <div
          v-for="tab in productTabs"
          :key="tab.key"
          :class="getModalTabClasses(tab)"
          @click="showModal = false"
        >
          <img v-if="tab.src" :src="tab.src" class="modal-tab-icon" />
          <a
            :href="tab.link"
            rel="noopener noreferrer"
            class="modal-tab-title"
            >{{ tab.name }}</a
          >
        </div>
      </div>

      <div class="modal-theme-mb">
        <span>外观切换</span>
        <!-- 移动端主题切换 -->
        <button @click="toggleDark" class="tool-switch" title="Toggle theme">
          <svg
            v-if="!isDark"
            class="normal-svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          <svg
            v-else
            class="dark-svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        </button>
      </div>
      <div class="modal-header">
        <a
          href="https://opentiny.design"
          title="OpenTiny"
          class="home-link home-link-mb"
        >
          <span>OpenTiny</span>
          <svg
            width="3"
            height="24"
            viewBox="0 -9 3 24"
            class="h-5 rotate-0 overflow-visible text-white/90"
          >
            <path
              d="M0 0L3 3L0 6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            ></path>
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, watch, nextTick } from "vue";
import { useData, useRoute, useRouter } from "vitepress";
import TabNavigation from "./TabNavigation.vue";
import { normalizeLink, isActiveRoute, isHomePage } from "../utils/router";
import { NavTabFactory } from "../entity";

// 获取 VitePress 数据
const { site, theme } = useData();

const route = useRoute();
const router = useRouter();

const showModal = ref(false);

// 获取主题配置
const themeConfig = computed(() => theme.value);

interface configNavItem {
  text: string;
  link: string;
  activeMatch?: string;
}

// 获取标签页类名
const getModalTabClasses = (tab: TabItem) => ({
  "modal-tab": true,
  "modal-tab-active": tab.key === activeProductTab.value,
});

// 转换导航配置为TabNavigation所需格式
const navigationTabs = computed(() => {
  const navTab = NavTabFactory(activeProductTab.value, route, site, themeConfig.value);
  return navTab.getTabs();
});

interface TabItem {
  key: string;
  name: string;
  link: string;
  disabled?: boolean;
}

// 是否显示导航栏: 如果当前路径是首页，则不显示导航栏
const getConfigKey = (link: any) => {
  return link.replace(/\/$/, "").split("/")[2];
};
// 是否显示导航栏: 如果当前路径是首页，则不显示导航栏
const showNavigation = computed(() => {
  return !isHomePage(route.path, site.value.base);
});

// 当前激活的导航标签
const activeNavTab = ref("");

// 处理导航标签变化
const getActiveNavTab = () => {
  const currentTab = navigationTabs.value.find((tab: TabItem) =>
    isActiveNav({ text: tab.name, link: tab.key, activeMatch: undefined })
  );

  const productPathMap: Record<string, string[]> = {
    "next-sdk": ["/next-sdk/"],
    "tiny-robot": ["/components/", "/tools/", "/suites/", "/best-practices/"],
    "tiny-editor": ["/demo/", "/api/", "/modules/"],
    "web-agent": ["/web-agent/"],
    "tiny-pro": ["/tiny-pro/"],
    "tiny-robot-ai": ["/tiny-robot-ai/"],
  };

  const segments = productPathMap[activeProductTab.value] || [];
  const isProductRoute = segments.some((seg) => route.path.includes(seg));

  activeNavTab.value = isProductRoute ? "guide" : currentTab?.key || "";
};

// 处理导航标签变化
const handleNavTabChange = (tabKey: string) => {
  const tab = navigationTabs.value.find((t: TabItem) => t.key === tabKey);
  if (tab?.link) {
    // 使用 VitePress 路由进行 SPA 导航，确保使用正确的路径
    const targetPath = normalizeLink(tab.link, site.value.base);
    router.go(targetPath);
  }
};

// 处理导航标签点击
const handleNavTabClick = (tab: TabItem) => {
  if (tab.link) {
    // 使用 VitePress 路由进行 SPA 导航，确保使用正确的路径
    const targetPath = normalizeLink(tab.link, site.value.base);
    router.go(targetPath);
  }
};

// 暗色模式状态
const isDark = ref(false);

// 初始化暗色模式状态
onMounted(() => {
  isDark.value = document.documentElement.classList.contains("dark");
  document.addEventListener("click", closeMoreFromOutside);
  window.addEventListener("resize", alignMoreMenu);
});

onUnmounted(() => {
  document.removeEventListener("click", closeMoreFromOutside);
  window.removeEventListener("resize", alignMoreMenu);
  if (moreCloseTimer) window.clearTimeout(moreCloseTimer);
});

// 切换暗色模式
const toggleDark = () => {
  const html = document.documentElement;
  const isDarkMode = html.classList.contains("dark");

  if (isDarkMode) {
    html.classList.remove("dark");
    localStorage.setItem("vitepress-theme-appearance", "light");
    isDark.value = false;
  } else {
    html.classList.add("dark");
    localStorage.setItem("vitepress-theme-appearance", "dark");
    isDark.value = true;
  }
};

interface NavItem {
  text: string;
  link: string;
  activeMatch?: string;
}

// 判断导航项是否激活
const isActiveNav = (navItem: NavItem) => {
  return isActiveRoute(
    route.path,
    navItem.link,
    navItem.activeMatch,
    site.value.base
  );
};

// 打开搜索
const openSearch = () => {
  // 触发 VitePress 默认搜索
  const event = new KeyboardEvent("keydown", {
    key: "k",
    ctrlKey: true,
    bubbles: true,
  });
  document.dispatchEvent(event);
};

const prefix = site.value.base || "/";

// 默认激活NEXT-SDKs
const activeProductTab = ref("");
// 产品Tab配置
const productTabs = computed(() => [
  {
    key: "next-sdk",
    name: "NEXT-SDKs",
    link: `${prefix}next-sdk/guide/quick-start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "next-sdk" ? "active" : "normal"
    }-next-sdk.svg`,
  },
  {
    key: "genui-sdk",
    name: "GenUI-SDK",
    link: `${prefix}genui-sdk/guide/quick-start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "genui-sdk" ? "active" : "normal"
    }-genui-sdk.svg`,
  },
  {
    key: "tiny-robot",
    name: "TinyRobot",
    link: `${prefix}tiny-robot/guide/quick-start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-robot" ? "active" : "normal"
    }-tiny-robot.svg`,
  },
  {
    key: "tiny-vue",
    name: "TinyVue",
    link: `${prefix}tiny-vue/guide/introduce`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-vue" ? "active" : "normal"
    }-tiny-vue.svg`,
  },
  {
    key: "tiny-engine",
    name: "TinyEngine",
    link: `${prefix}tiny-engine/guide/introduction`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-engine" ? "active" : "normal"
    }-tiny-engine.svg`,
  },
  {
    key: "tiny-robot-ai",
    name: "AI Extension",
    link: `${prefix}tiny-robot-ai/quick-start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-robot-ai" ? "active" : "normal"
    }-tiny-robot-ai.svg`,
  },
  {
    key: "tiny-editor",
    name: "TinyEditor",
    link: `${prefix}tiny-editor/guide/quick-start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-editor" ? "active" : "normal"
    }-tiny-editor.svg`,
  },
  {
    key: "web-agent",
    name: "WebAgent",
    link: `${prefix}web-agent/guide/getting-started`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "web-agent" ? "active" : "normal"
    }-web-agent.svg`,
  },
  {
    key: "tiny-pro",
    name: "TinyPro",
    link: `${prefix}tiny-pro/guide/start`,
    src: `${prefix}images/logo-${
      activeProductTab.value === "tiny-pro" ? "active" : "normal"
    }-tinypro.svg`,
  },
]);

const MAX_VISIBLE_PRODUCTS = 5;
const navSectionRef = ref<HTMLElement | null>(null);
const moreMenuRef = ref<HTMLElement | null>(null);
const moreOpen = ref(false);
let moreCloseTimer: number | null = null;

const visibleProductTabs = computed(() => productTabs.value.slice(0, MAX_VISIBLE_PRODUCTS));
const overflowProductTabs = computed(() => productTabs.value.slice(MAX_VISIBLE_PRODUCTS));
const moreContainsActive = computed(() =>
  overflowProductTabs.value.some((tab) => tab.key === activeProductTab.value)
);

const alignMoreMenu = () => {
  const nav = navSectionRef.value;
  const menu = moreMenuRef.value;
  const first = nav?.querySelector(".nav-products .custom-tabs__item") as HTMLElement | null;
  if (!menu || !first || !moreOpen.value) return;
  const left = first.getBoundingClientRect().left - menu.getBoundingClientRect().left;
  menu.style.paddingLeft = `${Math.max(0, left)}px`;
};

const openMore = () => {
  if (moreCloseTimer) {
    window.clearTimeout(moreCloseTimer);
    moreCloseTimer = null;
  }
  moreOpen.value = true;
  nextTick(() => requestAnimationFrame(alignMoreMenu));
};

const scheduleCloseMore = () => {
  if (moreCloseTimer) window.clearTimeout(moreCloseTimer);
  moreCloseTimer = window.setTimeout(() => {
    moreOpen.value = false;
  }, 150);
};

const toggleMore = (event: MouseEvent) => {
  event.stopPropagation();
  moreOpen.value = !moreOpen.value;
  if (moreOpen.value) nextTick(() => requestAnimationFrame(alignMoreMenu));
};

const closeMoreFromOutside = (event: MouseEvent) => {
  const target = event.target as Node | null;
  if (!navSectionRef.value || !target || navSectionRef.value.contains(target)) return;
  moreOpen.value = false;
};

// 切换tab时路由跳转
const handleProductTabChange = (tabKey: string) => {
  const tab = productTabs.value.find((t) => t.key === tabKey);
  if (tab?.link) {
    const targetPath = normalizeLink(tab.link, site.value.base);
    router.go(targetPath);
    activeProductTab.value = tabKey;
    moreOpen.value = false;
  }
};

watch(
  () => route.path,
  () => {
    getActiveNavTab();
    const path = route.path.replace(new RegExp(`^${site.value.base}`), "/");
    if (path.includes("/next-sdk/")) {
      activeProductTab.value = "next-sdk";
    } else if (path.includes("/genui-sdk/")) {
      activeProductTab.value = "genui-sdk";
    } else if (path.includes("/tiny-robot-ai/")) {
      activeProductTab.value = "tiny-robot-ai";
    } else if (path.includes("/tiny-robot/")) {
      activeProductTab.value = "tiny-robot";
    } else if (path.includes("/tiny-vue/")) {
      activeProductTab.value = "tiny-vue";
    } else if (path.includes("/tiny-engine/")) {
      activeProductTab.value = "tiny-engine";
    } else if (path.includes("/tiny-editor/")) {
      activeProductTab.value = "tiny-editor";
    } else if (path.includes("/web-agent/")) {
      activeProductTab.value = "web-agent";
    } else if (path.includes("/tiny-pro/")) {
      activeProductTab.value = "tiny-pro";
    } else {
      activeProductTab.value = "";
    }
  },
  { deep: true, immediate: true }
);
watch(
  () => navigationTabs.value,
  () => {
    getActiveNavTab();
  },
  { deep: true, immediate: true }
);
</script>

<style lang="less" scoped>
.custom-header {
  --vp-c-divider: #f9f9f9;
  --search-border-color: #dfdfdf;

  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.dark .custom-header {
  --vp-c-divider: #282c34;
  --search-border-color: rgba(255, 255, 255, 0.2);
  background-color: #000000;
}

.header-container {
  max-width: 100%;
  margin: 0 auto;
  width: 100%;
}

/* 第一行样式 */
.header-top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 4rem;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 0 3rem;
  position: relative;
  z-index: 2;
}

/* 左右两列不允许压缩到内容宽度以下（1fr 轨道最小值 = min-content），
   避免中窄屏下 Logo/工具栏与中间导航重叠；
   空间不足时由中间导航（min-width: 0 + overflow-x: auto）自行横向滚动 */
.logo-section {
  display: flex;
  align-items: center;
  justify-self: start;
}

.logo-link {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--vp-c-text-1);
}

.nav-section {
  position: relative;
  justify-self: center;
  min-width: 0;
  overflow: visible;
}

.nav-products {
  display: flex;
  align-items: center;
}

.nav-more {
  position: relative;
  flex-shrink: 0;
}

.nav-more-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 40px;
  padding: 0 16px;
  border: 0;
  background: transparent;
  color: #595959;
  font-size: 14px;
  font-weight: 500;
  line-height: 40px;
  cursor: pointer;
  white-space: nowrap;
}

.nav-more-caret {
  transition: transform 0.25s ease;
}

.nav-more.is-open .nav-more-caret,
.nav-more:hover .nav-more-caret {
  transform: rotate(180deg);
}

.nav-more.is-active .nav-more-trigger,
.nav-more:hover .nav-more-trigger {
  color: #191919;
  font-weight: 600;
}

.nav-more-menu {
  position: fixed;
  top: 4rem;
  left: 0;
  right: 0;
  z-index: 3;
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  gap: 16px 0;
  width: auto;
  padding: 32px 48px 32px 0;
  background: #fff;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.nav-more-item {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border-radius: 33px;
  color: #595959;
  font-size: 14px;
  font-weight: 500;
  line-height: 40px;
  text-decoration: none;
  white-space: nowrap;
}

.nav-more-item img {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.nav-more-item:hover {
  color: #191919;
}

.nav-more-item.is-active {
  color: #191919;
  font-weight: 600;
  background: #f0f0f0;
}

.dark .nav-more-trigger {
  color: #808080;
}

.dark .nav-more.is-active .nav-more-trigger,
.dark .nav-more:hover .nav-more-trigger {
  color: #e6e6e6;
}

.dark .nav-more-menu {
  background: #1a1a1a;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
}

.dark .nav-more-item {
  color: #808080;
}

.dark .nav-more-item:hover {
  color: #e6e6e6;
  background: transparent;
}

.dark .nav-more-item.is-active {
  color: #e6e6e6;
  background: rgba(255, 255, 255, 0.08);
}

.nav-section :deep(.custom-tabs__nav) {
  gap: 0;
}
.nav-section :deep(.custom-tabs__item) {
  height: 40px;
  padding: 0 20px;
}
.nav-section :deep(.custom-tabs__item--active) {
  color: #191919;
  font-weight: 600;
  background: #f0f0f0;
  border-radius: 33px;
}
.nav-section :deep(.custom-tabs__item-underline) {
  background: transparent;
}
.nav-section :deep(.custom-tabs__item-underline--active) {
  background: transparent !important;
}

.dark .nav-section :deep(.custom-tabs__item--active) {
  color: #e6e6e6;
  background: rgba(255, 255, 255, 0.08);
}

/* 中窄屏（980–1479px）：压缩 Tab 密度与两侧留白，
   保证 1280–1440 常见笔记本宽度下中间导航完整放下；
   更窄时中间导航横向滚动（无重叠） */
@media (max-width: 1479px) {
  .header-top {
    padding: 0 1.5rem;
  }

  .nav-section :deep(.custom-tabs__item),
  .nav-more-item {
    padding: 0 12px;
    font-size: 13px;
  }
}

.tools-section {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: end;
}

.logo-icon {
  height: 32px;
  /* 避免全局 img { max-width: 100% } 导致 logo 在窄屏时被压缩 */
  max-width: none;
  /* 保证在某些布局下不会被最小宽度约束影响 */
  min-width: 0;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
}

/* 搜索栏样式 */
.search-section {
  display: flex;
  flex: 1;
  max-width: 512px;
  margin: 0 32px;
}

.search-container {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--vp-c-text-2);
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 39px;
  padding: 0 64px 0 40px;
  border: 1px solid var(--search-border-color);
  border-radius: 12px;
  font-size: 14px;
  color: var(--vp-c-text-1);
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
  background-color: var(--vp-c-bg);
}

.search-input::placeholder {
  color: var(--vp-c-text-2);
}

.search-shortcut {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}

.kbd {
  padding: 4px 8px;
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  font-size: 12px;
  font-family: ui-monospace, SFMono-Regular, Monaco, Consolas, monospace;
  color: var(--vp-c-text-2);
}

/* 工具栏样式 */
.tools-section {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: end;
  /* 按钮文字不折行 */
  white-space: nowrap;
}

.home-link {
  --home-link-bg-color: #191919;
  --home-link-text-color: #ffffff;
  --tool-button-color: #f5f5f5;

  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--home-link-text-color);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;
  padding: 4px 16px;
  border-radius: 25px;
  text-align: center;
  background-color: var(--home-link-bg-color);
}

.home-link-mb {
  width: 182px;
  line-height: 38px;
  justify-content: center;
  padding: 0;
}

.dark .home-link {
  --home-link-bg-color: #1476ff;
  --home-link-text-color: #ffffff;
  --tool-button-color: #1a1a1a;
}

.tool-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  border-radius: 32px;
  color: var(--tool-button-color);
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.tool-button:hover {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.tool-switch {
  position: relative;
  border-radius: 11px;
  display: block;
  width: 40px;
  height: 20px;
  flex-shrink: 0;
  margin-top: 8px;
  border: 1px solid #e6e6e6;
  background-color: #f0f0f0;
  transition: border-color 0.25s, background-color 0.25s;
}
.tool-switch .normal-svg {
  background: #ffffff;
  border-radius: 50%;
}
.dark .tool-switch {
  border: 1px solid #333333;
  background-color: #333333;
  display: flex;
  flex-direction: row-reverse;
}
.dark .tool-switch .dark-svg {
  background: #000000;
  border-radius: 50%;
}
/* 第二行样式：页面导航居左显示，不跟随 header-top 居中 */
.header-bottom {
  height: var(--vp-nav-bottom-height);
  display: flex;
  align-items: center;
  padding: 0 3rem;
  position: relative;
  z-index: 1;
  /* 空间不足时横向滚动而非折行/溢出 */
  overflow-x: auto;
  scrollbar-width: none;
}
.header-bottom::-webkit-scrollbar {
  display: none;
}

/* 响应式设计 */
@media (min-width: 980px) {
  .mb-container {
    display: none;
  }
}

@media (max-width: 979px) {
  /* 移动端适配：窄屏时使用较小的 logo，避免溢出 */
  .mb-logo .logo-icon {
    width: 160px;
    height: 26px;
    max-width: none;
  }
  .header-top {
    display: none;
  }
  .mb-container {
    display: block;
  }
  .mb-navbar {
    height: 64px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 16px;
    position: relative;
    border-bottom: 1px solid var(--search-border-color);
  }

  .mb-logo {
    display: flex;
    align-items: center;
  }

  .nav-buttons {
    display: flex;
    gap: 20px;
  }

  .nav-button {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 32px;
  }

  .nav-button svg {
    width: 20px;
    height: 20px;
    margin-left: 6px;
  }

  .nav-button:hover {
    background-color: var(--vp-c-bg-soft);
  }
  .modal-overlay {
    position: fixed;
    overflow-y: auto;
    z-index: 99;
    inset: 0;
    backdrop-filter: blur(4px);
    background-color: rgba(11, 12, 15, 0.2) !important;
  }
  .dark .modal-overlay {
    background: rgba(0, 0, 0, 0.8);
  }
  .modal {
    position: fixed;
    top: 64px;
    right: 0;
    width: 223px;
    border-radius: 12px;
    padding: 20px;
    background: rgb(255, 255, 255);
    overflow: hidden;
    z-index: 1000;
    animation: modal-appear 0.3s ease-out;
    border: 1px solid rgba(0, 0, 0, 0.2);
  }
  .dark .modal {
    background: rgba(0, 0, 0);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  @keyframes modal-appear {
    from {
      opacity: 0;
      transform: translateY(-20px) scale(0.9);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .modal-header {
    color: var(--home-link-text-color);
    font-weight: 600;
    font-size: 18px;
    margin-top: 16px;
  }

  .modal-theme-mb {
    display: flex;
    margin-top: 16px;
    background-color: #f5f5f5;
    border-radius: 8px;
    line-height: 38px;
    font-size: 14px;
    color: #595959;
    padding: 0 12px;
  }
  .modal-theme-mb span {
    flex: 1;
  }
  .modal-theme-mb .tool-button {
    margin-top: 3px;
  }
  .dark .modal-theme-mb {
    background-color: #1a1a1a;
    color: #ffffff;
  }
  .modal-tabs {
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid #e6e6e6;
  }
  .dark .modal-tabs {
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }

  .modal-tab {
    display: flex;
    align-items: center;
    cursor: pointer;
    margin-bottom: 16px;
    transition: all 0.2s ease;
  }

  .modal-tab-icon {
    font-size: 20px;
    margin-right: 15px;
    color: #4b6cb7;
    width: 24px;
    text-align: center;
  }

  .modal-tab-title {
    font-size: 16px;
    color: #595959;
  }
  .modal-tab-active .modal-tab-title {
    color: #191919;
  }
  .dark .modal-tab-active .modal-tab-title {
    color: #e6e6e6;
  }
  .modal-tab-title:hover {
    color: #191919;
  }
  .dark .modal-tab-title {
    color: #808080;
  }
  .dark .modal-tab-title:hover {
    color: #e6e6e6;
  }

  .mb-route-indicator {
    background: #e9ecef;
    padding: 10px 15px;
    border-radius: 8px;
    display: inline-block;
    margin-top: 10px;
    font-weight: 500;
    color: #495057;
  }
}
@media (max-width: 679px) {
  .header-top {
    display: none;
  }
  /* 第二行样式 */
  .header-bottom {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
/* 可访问性支持 */
@media (prefers-contrast: high) {
  .custom-header {
    border-bottom: 2px solid var(--vp-c-divider);
  }

  .nav-item-active::before {
    height: 3px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-item-active::after,
  .nav-item,
  .tool-button,
  .search-input {
    animation: none;
    transition: none;
  }
}
</style>
