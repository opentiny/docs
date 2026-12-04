import vueJsx from '@vitejs/plugin-vue-jsx'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitepress'
import { vitepressDemoPlugin } from 'vitepress-demo-plugin'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import { isMermaidFence, renderMermaidFence } from './theme/markdown/mermaid'
import { tinyEditorDemoPlugin } from './theme/markdown/tiny-editor-demo'
import { tinyproDocsPlugin } from './theme/markdown/tinypro-docs'
import { tinyRobotLinks } from './theme/markdown/tiny-robot-links'
import path from 'path'
import fs from 'node:fs'
import { fileURLToPath } from 'url'
import { createRewrites, loadSidebar } from './sidebar'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
// robot-wxt 的 tsconfig 继承 wxt 生成的配置，仓库里没有这份文件。
// 示意图组件在该目录下编译时，先补一个空配置，避免 Vite 解析失败。
const wxtTsconfig = path.join(rootDir, 'web-agent-enterprise/packages/robot-wxt/.wxt/tsconfig.json')
if (!fs.existsSync(wxtTsconfig)) {
  fs.mkdirSync(path.dirname(wxtTsconfig), { recursive: true })
  fs.writeFileSync(
    wxtTsconfig,
    JSON.stringify({ compilerOptions: { target: 'ESNext', module: 'ESNext', moduleResolution: 'Bundler', jsx: 'preserve' } })
  )
}
const sidebar = await loadSidebar(rootDir)
const normalizePath = (path: string, targetStyle: 'windows' | 'linux' = 'linux') => {
  if (targetStyle === 'windows') {
    return path.replace(/\//g, '\\')
  }
  return path.replace(/\\/g, '/')
}

const resolveSubmoduleRelativePathsPlugin = (options: { source: string; target: string }[] = []) => ({
  name: 'resolve-submodule-relative-paths',
  // source: 导入的路径，例如 '../../demos/attachments/basic.vue'
  // importer: 发起导入的文件路径，例如 '.../docs/project-a/docs/src/components/bubble.md'
  resolveId(source, importer) {
    const targetStyle = source.includes('\\') ? 'windows' : 'linux'
    const index = options.findIndex((option) => source.includes(normalizePath(option.source, targetStyle)))
    if (index !== -1) {
      return source.replace(
        normalizePath(options[index].source, targetStyle),
        normalizePath(options[index].target || '', targetStyle)
      )
    }
    // 如果不满足条件，则不处理
    return null
  }
})

const reactDemoRE = /\/demos\/(?:[a-z-]+\/)?react\/.*\.[jt]sx$/

// TinyRobot 文档用站点根路径引用 src/public 里的图片。汇总站点的 public 目录不包含这些文件，
// 构建时把这类绝对路径解析回子模块里的真实文件。
const tinyRobotPublicAssetsPlugin = () => {
  const publicDir = path.resolve(rootDir, 'tiny-robot/docs/src/public')
  return {
    name: 'tiny-robot-public-assets',
    resolveId(source: string, importer?: string) {
      if (!importer || !source.startsWith('/') || source.startsWith('//')) return null
      if (!importer.replace(/\\/g, '/').includes('/tiny-robot/docs/src/')) return null
      const pathname = decodeURIComponent(source.split(/[?#]/)[0])
      const asset = path.resolve(publicDir, `.${pathname}`)
      if (asset !== publicDir && !asset.startsWith(publicDir + path.sep)) return null
      if (!fs.existsSync(asset)) return null
      return asset
    }
  }
}
// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'OpenTiny NEXT',
  description: 'OpenTiny NEXT',
  // 忽略死链检查（true 会跳过 VitePress 的 dead link 报错）
  ignoreDeadLinks: true,
  outDir: 'dist',
  srcExclude: [
    '**/README*.md',
    '**/develop-demo-en.md',
    '**/theme-en.md',
    'tiny-vue/packages/**/*.md',
    'tiny-engine/packages/**/*.md',
    'tiny-robot/packages/**/*.md',
    'next-sdk/packages/**/*.md',
    'genui-sdk/packages/**/*.md',
    // tinyglobby 的 ignore 会丢掉 ! 反选，不能用「整仓排除再放行」。
    // TinyPro 文档只取 tiny-pro/docs 下的指南。首页和仓库里其余 markdown 不编进本站。
    'tiny-pro/template/**',
    'tiny-pro/.github/**',
    'tiny-pro/CONTRIBUTING.md',
    'tiny-pro/docs/index.md',
    // 私有单仓只发布 TinyRobot AI 助手用户文档，其余 Markdown 按目录排除。
    'web-agent-enterprise/docs/**',
    'web-agent-enterprise/.github/**',
    'web-agent-enterprise/skills/**',
    'web-agent-enterprise/AGENTS.md',
    'web-agent-enterprise/CLAUDE.md',
    'web-agent-enterprise/packages/agent-server/**',
    'web-agent-enterprise/packages/mcp-services/**',
    'web-agent-enterprise/packages/robot-client/**',
    'web-agent-enterprise/packages/web-portal/**',
    'web-agent-enterprise/packages/robot-wxt/specs/**',
    'web-agent-enterprise/packages/robot-wxt/src/**',
    'web-agent-enterprise/packages/robot-wxt/AGENTS.md',
    'web-agent-enterprise/packages/robot-wxt/CLAUDE.md',
    // 源站首页是另一套 VitePress home，本站从快速入门进入。
    'web-agent-enterprise/packages/robot-wxt/docs/index.md'
  ],
  base: process.env.VITEPRESS_BASE || '/',
  head: [['link', { rel: 'icon', href: '/images/logo-mini.svg' }]],
  vite: {
    // 允许以大写扩展名结尾的图片/静态资源被当作资产处理，避免被 import-analyze 当作 JS 解析
    assetsInclude: ['**/*.{png,PNG,jpg,JPG,jpeg,JPEG,gif,GIF,webp,WEBP,svg,SVG}'],
    plugins: [
      // vueJsx忽略对react demo的解析
      vueJsx({ exclude: [reactDemoRE] }),
      react({ include: /\.(jsx|tsx)$/ }),
      resolveSubmoduleRelativePathsPlugin([
        {
          source: path.resolve(rootDir, 'demos'),
          target: path.resolve(rootDir, 'tiny-robot/docs/demos')
        }
      ]),
      tinyRobotPublicAssetsPlugin()
    ],
    server: { open: true },
    esbuild: {
      include: [/\.ts$/, reactDemoRE]
    },
    // 子模块里有大量独立站点的 index.html。依赖扫描如果把它们都当成入口，
    // 会扫到无效的 import.meta.glob，导致文档站起不来。
    optimizeDeps: {
      entries: ['.vitepress/theme/index.ts'],
      include: ['react', 'react-dom', 'react/jsx-runtime', 'antd']
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@opentiny/tiny-robot-style': '../../tiny-robot/packages/components/dist/style.css',
        '@demos': '../' // 根据你的项目结构调整路径
      }
    }
  },
  markdown: {
    config: (md) => {
      // tiny-editor 的 :::demo src=... 转成 <demo vue="..." />，再交给 vitepress-demo-plugin
      md.use(tinyEditorDemoPlugin)
      md.use(tinyproDocsPlugin)
      md.use(tinyRobotLinks)
      md.use(vitepressDemoPlugin, {
        playground: { show: true },
        codeTransformer: (code) => {
          return code.replace(/import\.meta\.env\.BASE_URL/g, `'${process.env.VITEPRESS_BASE || '/'}'`)
        }
      })
      md.use(tabsMarkdownPlugin)
      // map unsupported languages to supported ones for highlighter
      const _fence = md.renderer.rules.fence
      const langMap: Record<string, string> = { env: 'bash', vue3: 'vue', properties: 'ini' }
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token && isMermaidFence(token)) {
          return renderMermaidFence(token, idx, env || {})
        }
        if (token && token.info) {
          const info = token.info.trim()
          const lang = info.split(/\s+/)[0]
          if (langMap[lang]) {
            token.info = info.replace(new RegExp('^' + lang + '\\b'), langMap[lang])
          }
        }
        return _fence ? _fence(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
      }
    }
  },
  rewrites: createRewrites(rootDir),
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/images/logo-mini.svg',
    siteTitle: 'OpenTiny NEXT',
    outline: 'deep',
    nav: [
      {
        text: '指南',
        link: '/tiny-robot/guide/quick-start',
        activeMatch: '/guide/'
      },
      {
        text: '演示',
        link: '/tiny-robot/examples/chat-tiny-robot',
        activeMatch: '/examples/'
      },
      {
        text: '迁移指南',
        link: '/tiny-robot/migration/',
        activeMatch: '/migration/'
      }
    ],
    engineNav: [
      {
        text: '使用指南',
        link: '/tiny-engine/guide/introduction',
        activeMatch: '/guide/'
      },
      {
        text: '平台开发指南',
        link: '/tiny-engine/dev/dev-intro',
        activeMatch: '/dev/'
      },
      {
        text: '网站文档',
        link: '/tiny-engine/portal/ecosystem-intro',
        activeMatch: '/portal/'
      }
    ],
    genuiNav: [
      {
        text: '快速开始',
        link: '/genui-sdk/guide/quick-start',
        activeMatch: '/guide/'
      },
      {
        text: '参考文档',
        link: '/genui-sdk/components/renderer',
        activeMatch: '/components/'
      },
      {
        text: '特性示例',
        link: '/genui-sdk/examples/renderer/custom-actions',
        activeMatch: '/examples/'
      },
      {
        text: '协议规范',
        link: '/genui-sdk/schema/protocol',
        activeMatch: '/schema/'
      }
    ],
    sidebar,
    search: {
      provider: 'local'
    }
  }
})
