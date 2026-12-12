# BETA版的BEITA

> 一个永远在测试版的人：Coopanion 插件、AI、游戏与生活笔记。

- 线上站点：https://37ofhl7vibfsho4jrbm.traesite.cn
- 仓库：https://github.com/wocwang/beita-blog
- 框架：Astro 7 + [Firefly](https://github.com/CuteLeaf/Firefly)，视觉参考星辉博客与 Firefly，但去掉了默认动漫壁纸和模板化组件
- 托管目标：Cloudflare Pages（当前临时部署在 Trae）

## 这个站在写什么

| 分支 | 内容 |
| --- | --- |
| 插件与 AI 折腾 | Coopanion 扩展、Live2D、语音转写、模型接入 |
| 游戏与 ACG | 陪玩插件、Mod、通关后的碎念 |
| 学习分享 | 笔记、复盘、方法论 |
| 生活随笔 | 工位、夜路、凉掉的茶 |

## 日常命令

```powershell
pnpm install          # 安装依赖
pnpm dev              # 本地预览 http://localhost:4321
pnpm new-post 文章名   # 新建文章草稿（中文名会转拼音 slug）
pnpm check            # Astro 类型检查
pnpm build:cf         # Cloudflare 用的构建：Astro + 裁剪 + 压缩 + Pagefind
pnpm preview          # 预览生产构建
```

> `pnpm build` 是 Firefly 上游的完整构建，会联网抓 GitHub / VNDB 数据；Cloudflare 上用 `build:cf`。

## 关键文件

- 站点标题、导航、页面开关、主题色：`src/config/siteConfig.ts`
- 背景壁纸与首页横幅文案：`src/config/backgroundWallpaper.ts`
- 作者名片与社交链接：`src/config/profileConfig.ts`
- Giscus 评论：`src/config/commentConfig.ts`
- 友链名单：`src/config/friendsConfig.ts`
- 首页「此刻进行时」：`src/components/beita/HomeIntro.astro`
- 去模板化的样式覆盖：`src/styles/beita.css`
- 文章目录：`src/content/posts/`
- 关于页：`src/content/spec/about.md`
- 动态：`src/content/dynamic/`
- Cloudflare 缓存与安全头：`public/_headers`

## 写作流程

1. `pnpm new-post 文章名`
2. 在 `src/content/posts/` 里补 frontmatter 和正文
3. `pnpm dev` 本地预览
4. `git push`，Cloudflare Pages 自动构建上线

## 部署到 Cloudflare Pages

1. 把仓库推送到 GitHub（已公开：`wocwang/beita-blog`）。
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 构建配置：
   - Framework preset：`Astro`
   - Build command：`pnpm run build:cf`
   - Build output directory：`dist`
   - 环境变量：`NODE_VERSION=22`、`PNPM_VERSION=12.23.0`
4. 在 **Custom domains** 绑定自己的域名，Cloudflare DNS 会自动配好 CNAME 与 HTTPS。

`public/_headers` 已经配好静态资源长缓存、RSS 10 分钟缓存和基础安全头。

## Giscus 评论

评论使用 GitHub Discussions，配置在 `src/config/commentConfig.ts`：

- 仓库：`wocwang/beita-blog`
- 分类：`Announcements`
- 映射：`pathname`
- 仓库已开启 Discussions

还需要在仓库上安装一次 [giscus App](https://github.com/apps/giscus/installations/new)，选择 `beita-blog` 授权。安装后评论即可生效，不需要重新部署；在此之前访客会看到 giscus 未安装的提示。

## 目录结构

```text
src/
├── components/beita/   # 自定义首页组件
├── config/             # 站点、壁纸、评论、友链配置
├── content/            # 文章、动态、关于页
├── styles/beita.css    # 去模板化样式
└── pages/              # 路由
public/
├── _headers            # Cloudflare 缓存与安全头
└── favicon/            # 站点图标
```

## 致谢与许可

- [Firefly](https://github.com/CuteLeaf/Firefly)：MIT，本站的底座
- [Fuwari](https://github.com/saicaca/fuwari)：MIT，Firefly 的上游
- [Astro](https://astro.build)：静态站点框架

代码以 MIT 许可开源，文章内容版权归作者所有。
