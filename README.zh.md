# DSH 包豪斯主题

[English](./README.md) · **简体中文**

基于 `dsh-retro-skeuomorphic` 的独立包豪斯风格分支。原版保留不变；本主题使用独立插件 ID、设置存储和版本号。

## 设计语言

- **基础形**：方、对角线，以平面构图装饰开始页。
- **网格与线条**：细分隔线、粗结构边、固定模数；去掉玻璃、纸张、拉丝金属和鼠标追光。
- **字体与形状**：现代无衬线字体、直角、清晰的状态色块。
- **两套主题色**：鼠尾草绿与天鹅绒紫，一键切换并记忆。
- **三种外观**：浅色、灰色、深色。
- **功能保留**：常驻悬浮侧栏、本地 / SSH 工作区分区、主界面几何底纹开关。

## 界面预览

![界面预览 1](./docs/screenshots/01-light-home.png)

![界面预览 2](./docs/screenshots/02-dark-conversation.png)

![界面预览 3](./docs/screenshots/03-dark-start-panel.png)

## 本地安装

```sh
dsh plugin --profile desktop add "file:C:\Users\24123\Documents\deepseek-harness\default-workspace\dsh-retro-bauhaus"
```

安装后启用 **DSH Bauhaus**。为避免两套主题同时覆盖，请停用原版 `dsh-retro-skeuomorphic`。

在侧边栏的新建会话下方可以切换工作区范围、绿／紫主题色、浅／灰／深外观，以及几何底纹。关闭插件即恢复宿主默认样式。

## 文件

- `client.js` — 配色 token、几何样式和侧栏交互。
- `cordis.patch.yml` — 插入独立的 `retro-bauhaus` 插件行。
- `locale/*.json` — 插件管理器标题与描述。
- `assets`、`docs` — 图形和界面截图素材。

## 许可

MIT，保留上游作者与许可证。
