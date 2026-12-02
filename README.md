# 记得开心一点 · 个人作品实验室

个人项目与能力展示。首页提供钴蓝图纸（默认）与城市手记两种版式。可分享 `?theme=blueprint` 或 `?theme=fieldnotes`，项目深链仍使用 `#project/<id>`。

网站：https://jidekaixin2dian.github.io/

项目资料集中在 `projects.js`，叙事页的对应资料在 `journey.js`。首页、展厅和实作档案共用四张帧律 v0.8.0 原版界面。使用 [v0.8.0 官方便携包](https://github.com/jidekaixin2dian/fps-tune/releases/tag/v0.8.0)（提交 `c7cea10`）的 WPF 程序集与隔离配置渲染工作台、性能会话、优化和设置页，按原尺寸 1700 × 1075 保存为无损 WebP。

上游贡献记录集中在 `activity.js`，范围是 `jidekaixin2dian` 向其他所有者的公开仓库提交的 PR。按上游合入、开放、关闭未合入分别展示，插件目录收录也注明在合入数内。项目版本更新对应具体发行标签，预览版单独标明。日期按 GitHub 的 UTC 时间记录。

使用 Node.js 24 验证项目字段、图片和页面本地资源。在线检查也会比对记录中的 PR 状态与 GitHub 当前状态。

```text
node scripts/check-links.mjs
node scripts/check-links.mjs --online
```

`--online` 额外检查公开链接目标，可通过 `GITHUB_TOKEN` 使用 GitHub API 配额。提交和 PR 自动运行离线检查；手动运行 Site checks 会再检查外链，避免上游短暂不可用阻塞普通内容更新。
