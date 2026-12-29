# 记得开心一点 · 开源作品集

[个人网站](https://jidekaixin2dian.github.io/) · [GitHub](https://github.com/jidekaixin2dian)

纯静态站点，直接使用 HTML、CSS 和 JavaScript。内置字形和图片，不需要构建或 CDN。仓库根目录运行 `python -m http.server 4197 --bind 127.0.0.1` 后打开 [本地预览](http://127.0.0.1:4197/)。

## 页面与内容

- `index.html`、`home.css`、`home.js` 是新版首页。浅色为默认值，深色偏好保存在本机。项目可按名称、技术和功能搜索，也能按领域筛选。项目详情地址沿用 `#project/<id>`。
- `project-icons.js` 绘制项目图标。`showcase.js` 控制帧律的旋转拆解、会话检索的涟漪和页尾的玻璃笑脸。点帧律图形重播，点文字打开详情。`river.css` 让渡轮、飞鸟和江面反光各自随滚动变化。
- `orbit.js` 用 4 张 WebP 图集在画布上播放 96 帧金属三叶结。轻点图形或播放键可播放、暂停，左右拖动或按方向键可逐段旋转。触屏等待用户操作。开启减少动态效果或节省流量时，三叶结和帧律都等手动播放才加载动画。
- `classic.html` 保留钴蓝图纸和城市手记。已有的 `?theme=blueprint` 和 `?theme=fieldnotes` 分享地址会带原查询参数和项目锚点打开经典版。
- `studio.html` 是实作档案，`go/` 是上海短途路线《出去一下》。手机可以滑动照片选路线，点选站点切换地图目标。`go/出去一下-离线版.html` 可单独保存。首页 `#exhibit` 直接打开三个项目故事。旧 `journey.html` 仅跳转，带 `problem=fps`、`context` 或 `handoff` 的链接直达对应详情。
- `projects.js` 保存项目、原作者、发行版本和证据链接。`activity.js` 只记录 jidekaixin2dian 向其他仓库提交并已合入的公开 PR。合入日期按 UTC 记录。首页色谱从左到右按时间排列，每片玻璃对应一条 PR，轮廓为装饰。可滑动、点按或用键盘方向键查看，点标题前往 GitHub。
- 2026 年 12 月 29 日这版收录 17 个项目、9 条发行记录。7 个上游仓库合入了 17 条 PR，其中 7 条是插件目录更新。

## 图像与字体

- 首屏手写字、页尾笑脸、帧律分层标志、会话检索插图均在本机 Blender 5.3 中渲染。帧律标志轮廓来自 [FpsTune v2.0.0 的 app.svg](https://github.com/jidekaixin2dian/fps-tune/blob/v2.0.0/FpsTune.Wpf/Assets/app.svg)。项目故事使用个人 GitHub 主页的[钛灰三叶结模型](https://github.com/jidekaixin2dian/jidekaixin2dian/blob/56fb4c131fae9d562d5b295947d39bdd6171ecf9/build/cover_blender_scene.py)。
- [帧律 v2.0.0](https://github.com/jidekaixin2dian/fps-tune/releases/tag/v2.0.0) 的便携包程序集版本为 `2.0.0+ecf0546`。用隔离配置离屏渲染运行控制台、性能会话、优化设置和设置页，均为原尺寸 1700 × 1075 无损 WebP。CS2 为示例选择，图中没有游戏性能实测数据。三个页面共用这组图。
- [Recall Search v0.2.0](https://github.com/jidekaixin2dian/dsh-recall-search/blob/v0.2.0/docs/images/recall-preview.png) 和 [File Actions v0.4.0](https://github.com/jidekaixin2dian/dsh-file-actions/blob/v0.4.0/assets/preview-reference.png) 使用对应版本的项目示例原图。PiWeb Desk 沿用既有桌面原图。
- 首页上海日落和随滚动行驶的渡轮由 `scripts/shanghai.mjs` 绘制，帧律背景由 `scripts/trails.mjs` 生成。《出去一下》内的[外滩夜景](https://commons.wikimedia.org/wiki/File:Bund_at_night_Shanghai.jpg) © Ernest Jourdier，2025，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。经典版七宝老镇照片署名见页脚。
- 字体来源和许可见 [fonts/NOTICE.md](fonts/NOTICE.md)。补字脚本保留原 `jk-text.woff2`，新增字符单独存放。视觉参考 [Apple 设计分析](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md/apple)。

在仓库根目录可用以下命令重新生成。短片命令中的 `path/to/cover_blender_scene.py` 指上面链接的三叶结模型脚本，输出 120 帧、30 fps、4 秒的无声视频。

```text
blender -b -t 6 -P scripts/hello.py -- 2400 120 images/hello.webp
blender -b -t 6 -P scripts/hello.py -- 1080 72 images/smile.webp
blender -b -t 6 -P scripts/hello.py -- 1080 72 images/smile-wink.webp
blender -b -t 6 -P scripts/sculptures.py -- 1350 84 images/velocity-front.webp
blender -b -t 6 -P scripts/sculptures.py -- 1350 84 images/velocity-middle.webp
blender -b -t 6 -P scripts/sculptures.py -- 1350 84 images/velocity-back.webp
blender -b --factory-startup --python-exit-code 1 -P scripts/velocity_motion.py -- 704 64 work/velocity
ffmpeg -framerate 25 -i work/velocity/frame-%03d.png -frames:v 72 -c:v libwebp_anim -pix_fmt bgra -quality 91 -compression_level 5 -loop 1 images/velocity-motion.webp
node scripts/trails.mjs images/trails.webp
node scripts/shanghai.mjs
blender -b -t 6 -P scripts/orbit.py -- path/to/cover_blender_scene.py work/orbit
ffmpeg -hide_banner -loglevel error -framerate 30 -start_number 1 -i work/orbit/frame-%04d.png -c:v libx264 -pix_fmt yuv420p -vf scale=896:896:flags=lanczos -crf 21 -preset slow -movflags +faststart -an -frames:v 120 images/orbit.mp4
ffmpeg -v error -i images/orbit.mp4 -vf "fps=24,scale=512:512:flags=lanczos,tile=6x4" -c:v libwebp -q:v 80 -compression_level 5 'images/orbit-%d.webp'
blender -b -t 6 -P scripts/sculptures.py -- 1500 96 images/lens-sculpture.webp
```

## 验证

```text
node scripts/check-links.mjs
node scripts/check-links.mjs --online
```

Node.js 24 可检查项目字段、分类入口、截图版本、字体和本地资源。在线检查额外访问公开链接，并用 GitHub API 比对 PR 状态。可通过环境变量 `GITHUB_TOKEN` 提供 API 配额。推送和 PR 自动运行离线检查，手动运行 Site checks 可查外链。
