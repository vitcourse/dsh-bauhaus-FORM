# 构形 FORM · DeepSeek Harness 主题

**简体中文** · [English](./README.en.md)

独立主题插件 `dsh-form-glass`，仓库位于 [vitcourse/dsh-bauhaus-FORM](https://github.com/vitcourse/dsh-bauhaus-FORM)。使用 React 插槽、原生面板和本地矢量图，不依赖其他主题，不访问网络。

> 本仓库自 1.0.0 起以 **FORM** 取代早期的 `0.1.0-bauhaus.1` 实验版。插件 ID 仍为 `form-glass`，本地偏好存储键仍为 `dsh.form.glass.v1`。

## 界面预览

![暗底 · 紫色｜悬浮栏与本地、SSH 工作区](./assets/form-night.png)

亮底 · 绿 | 灰底 · 橙
--- | ---
![亮底绿色新会话](./assets/form-day.png) | ![灰底橙色新会话](./assets/form-gray.png)

**文件交付与任务** · 文件卡和任务面板采用直角，图标底框、操作按钮和进度标签也保持方正。

![Word、PDF 文件卡与展开的任务清单](./assets/form-cards.png)

*截图经过裁切，工作区、会话和文件内容已替换为演示数据。*

## 特色

- **包豪斯几何与雾面玻璃。** 方形色块、粗细线条和几何字标与半透明磨砂、细颗粒、高光斜边及指针光斑结合。FORM 字标随主题色变化，跨越矩形边界的部分反色显示。
- **Logo 返回当前会话。** 打开插件等功能页时点击左上角 Logo 会回到当前会话，不会新建会话；已处于会话中时点击无反应。
- **明度和颜色独立选择。** 新会话下方三枚明度钮分别为亮 · 瓷白、灰 · 银灰、暗 · 墨黑；右侧三枚色钮为翡翠、鸢尾、柑橘，共九种配色。瓷白和银灰沿用宿主浅色模式，墨黑使用宿主深色模式。
- **本地与 SSH 分区明确。** 工作区按全部 / 本地 / SSH 筛选，再点一次当前项回到全部；工作区行带本地或 SSH 铭标，远程会话的标记为斜向箭头。筛选只隐藏无关行，不切换实际连接，也不改变会话目录。
- **独立悬浮栏。** 收起工作区时依然常驻。点悬浮栏顶部的左箭头滑入屏幕边缘，悬停左侧中部的透明拉手可预览箭头，点击展开。
- **固定插件。** 点四格加号「更多」，用右侧开关选择常驻图标；点击名称也能打开未固定的面板。再次点击当前悬浮栏图标可返回会话。按 Esc 或点击面板外关闭。收起状态和固定选择保存在本机 `dsh.form.glass.rail.v1`，不会禁用插件。
- **工作台。** 右侧“开始”页显示时间、日期与原生文件导航器，点击路径栏可进入完整文件面板。文件树保留本机与 SSH 文件入口。
- **有回应的交互。** 按钮与卡片有按压缩放、悬停上移、指针局部反光和主题色描边；跟随系统“减少动态效果”和“减少透明度”设置。
- **字体的层次。** 中文优先本地 Noto Sans SC，西文正文使用 Segoe UI，标题与数字使用 Bahnschrift，代码使用 Cascadia Mono；缺少字体时自动回退，不下载字体。

## 状态与颜色

- 本地和 SSH 各有独立铭标。远程会话由 `dsh-remote` 插件标记；斜箭头保留原始提示，悬停仍可查看。
- 宿主状态优先于远程标记显示：菱形表示完成未读，三角表示待处理，叉号表示失败，转环表示运行中。
- 九种配色和三种明度均保存在当前浏览器的 localStorage；不会写入账号或同步到其他设备。

## 安装

从 GitHub 安装（仓库名是 `dsh-bauhaus-FORM`，包名是 `dsh-form-glass`）：

```sh
dsh plugin --profile desktop add github:vitcourse/dsh-bauhaus-FORM
```

或克隆后从本地目录安装：

```sh
git clone https://github.com/vitcourse/dsh-bauhaus-FORM.git
dsh plugin --profile desktop add file:./dsh-bauhaus-FORM
```

启用 **FORM** 后，请在插件管理中停用其他同类主题（例如 `dsh-retro-skeuomorphic`），避免两套样式叠加。停用本插件即可恢复宿主默认外观。桌面配置通过本地依赖引用本目录时，使用中请勿移动目录。

## 开发

无需安装依赖。源码在 `src/`，`client.js` 是由构建脚本生成的单文件插件：

```sh
node build.mjs
node --check client.js
node test.mjs
```

- `src/main.js`：插件入口、状态、插槽与交互逻辑。
- `src/theme.css`：样式与九种配色变量。
- `src/print.svg`：原创 FORM 版画。
- `build.mjs`：将 CSS 与 SVG 内联进 `client.js`。
- `test.mjs`：九种配色、明度持久化、筛选与目录类型测试。

## 改动范围与隐私

- 仅客户端主题：调色 token、样式、内联矢量装饰与侧栏 / 工作台视图增强。
- 不新增 Host 服务、网络请求、遥测或凭据。
- 不修改会话数据与文件内容。

## 许可

[MIT](./LICENSE)
