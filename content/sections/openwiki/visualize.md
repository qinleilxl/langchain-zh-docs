---
title: Visualize your wiki
titleZh: 可视化 Wiki
source: https://docs.langchain.com/oss/openwiki/visualize
status: translated
descriptionZh: 使用本地交互式节点图和阅读器浏览 OpenWiki Markdown Wiki。
---

# 可视化 Wiki

执行 `openwiki visualize`，即可在浏览器中并排查看交互式节点图和实时 Markdown 阅读器。也可以导出同一节点图与阅读器，用于静态托管。

## 打开可视化界面 {#open-the-visualizer}

在已有 `openwiki/` 目录的仓库中运行：

```bash
openwiki visualize
```

命令会在 `127.0.0.1:4321` 提供 `./openwiki`，并在浏览器中打开节点图。服务器运行时会自动读取 Wiki 文件的改动。节点图面板与 Markdown 阅读器并排显示，可以调整大小或折叠。

### 直接链接到指定页面 {#deep-link-to-a-page}

> [!NOTE]
> `#page=` URL 片段需要 OpenWiki v0.9.0 或更高版本。

在可视化工具的网址末尾添加 `#page=<id>` 片段，首次加载时就会打开指定的 Wiki 页面，而不是默认入口页。`<id>` 是页面相对于 Wiki 根目录的路径，不带 `.md` 扩展名：

```txt
http://localhost:4321/#page=architecture/overview
```

该片段不会发送给服务器。如果 ID 与已加载的图谱中任何页面都不匹配，可视化工具会直接回到默认入口页，不会报错。

## 选项 {#options}

```bash
openwiki visualize openwiki --port 4400 --no-open
```

| 参数或标志 | 说明 |
| --- | --- |
| `[path]` | 要展示的 Wiki 目录，默认是 `./openwiki`。 |
| `--port <port>` | 首选端口，默认是 `4321`。如果端口已被占用，会尝试下一个端口。 |
| `--no-open` | 不自动打开浏览器。 |
| `--export <dir>` | 导出静态查看器目录，而不是启动本地服务器。不能与 `--port` 或 `--no-open` 同用。 |

查看个人 Wiki：

```bash
openwiki visualize ~/.openwiki/wiki
```

![OpenWiki 可视化工具：交互式节点图与实时 Markdown 阅读器并排显示](https://mintcdn.com/langchain-5e9cc07a/BPy4qr0YTTF2625M/oss/images/openwiki/visualizer.gif?s=fe0362d13c1436c8a9f1a95cc864c447)

查看器包含：

- 一个交互式节点图，显示 Wiki 概念和它们之间的 Markdown 链接
- 一个并排显示的实时 Markdown 阅读器，展示选定的页面

节点图不显示 `INSTRUCTIONS.md` 等辅助文件。

## 导出静态站点 {#export-a-static-site}

要随生成的文档一起发布查看器，可以导出静态目录，不必启动服务器：

```bash
openwiki visualize <PATH> --export docs/openwiki-visualizer
```

导出目录包含 `index.html`、`client.js`、`client-lib.js`、`styles.css` 和 `graph.json`。客户端读取同一目录下的图文件，不使用实时刷新，因此可以托管在 GitHub Pages、MkDocs 或其他静态托管服务上。

> [!NOTE]
>
> 页面会从公共 CDN 加载绘图、Markdown 和图表库，因此本地和静态查看器都需要网络连接。

## 另请参阅 {#see-also}

- [快速开始](/oss/openwiki/quickstart)
- [代码模式](/oss/openwiki/code-mode)
- [CLI 命令参考](/oss/openwiki/cli-reference)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/visualize.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
