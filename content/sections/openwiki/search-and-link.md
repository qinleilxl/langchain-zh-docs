---
title: Search and link wikis
titleZh: 搜索和链接 Wiki
source: https://docs.langchain.com/oss/openwiki/search-and-link
status: translated
descriptionZh: 通过 MCP 搜索 OpenWiki 页面，将相关仓库的 Wiki 组成工作区。
---

# 搜索和链接 Wiki

OpenWiki 提供本地只读检索工具。编程智能体可以依据现有 Wiki 回答具体问题，无需启动文档生成。使用 `openwiki link` 可把相关仓库的 Wiki 放在一个命名工作区中，进而跨仓库搜索和阅读。

## 搜索和阅读 {#search-and-read}

让编程智能体在 Wiki 中查询某个问题：

```txt
Search this repository's OpenWiki for how retry handling works, then read the
relevant sections.
```

- **`openwiki_search`**：针对具体问题返回简短、按相关性排序的结果。
- **`openwiki_read`**：读取智能体从搜索结果中选定的完整章节。

当遇到具体的架构或依赖问题时，智能体可以搜索 Wiki、阅读相关章节，并在获得足够依据后停止。检索用于按需补充上下文，不必在每个任务开始时都执行。这些工具本身不会调用模型，也不会启动文档生成。

仓库链接到工作区后，可使用 `openwiki_list_workspaces` 和 `openwiki_list_wikis` 查看工作区及其中的 Wiki。工作区搜索结果会标明来自哪个 `wiki`，将该 ID 连同结果中的页面和章节锚点一起传给 `openwiki_read`。

这些工具随[编程智能体集成](/oss/openwiki/integrations)一起提供。安装集成后请重启宿主智能体，再让它搜索 Wiki。

### 读取时返回来源信息 {#return-provenance-with-a-read}

在 `openwiki_read` 中设置 `includeProvenance`，除了选中的章节，还会收到为该页面记录的来源信息。响应会添加 `provenance` 对象，其中包含：

- **`sources`**：按编写顺序列出 OKF 前置元数据中的来源。每条有一个 `resource`，也可以有 `id`。
- **`claims`**：为页面持久保存的事实声明。每条包括稳定的 `id` 和 `evidence` 数组，数组中的 `resource`、`version` 对是在事实声明成立时记录的。

来源信息帮助定位页面引用了什么、各条声明最近何时成立。它不保证引用证据仍然是最新的，也不表示证据已经核验。

> [!NOTE]
>
> `includeProvenance` 需要 OpenWiki v0.7.3 或更高版本。

## 创建 Wiki 工作区 {#create-wiki-workspaces}

一个服务通常横跨多个仓库。使用 `openwiki link` 把现有 Wiki 加入一个命名工作区，智能体就可以搜索整个服务，并从任一成员 Wiki 中读取章节。

从包含这些仓库的目录（例如 `~/dev`）启动工作区管理器：

```bash
cd ~/dev
openwiki link
```

创建一个工作区（例如 `Payments`），再选择要加入的仓库。成员仓库保留各自的 Wiki，可以同时加入多个工作区，也不必共用父目录。查找器会从启动目录开始，在可修改的路径下逐步列出 Git 仓库。未生成 OpenWiki 文档的仓库会显示为灰色。工作区注册信息保存在 `~/.openwiki`，或由 `OPENWIKI_CONFIG_DIR` 指定的目录。

### 搜索范围 {#search-scope}

按下列规则选择搜索范围：

1. Wiki 不属于任何工作区时，仅搜索自身。
2. 仅属于一个工作区时，自动搜索该工作区。
3. 属于多个工作区时，搜索设为活动状态的工作区。
4. 属于多个工作区却没有活动工作区时，搜索返回 `workspace_required`，智能体会询问要使用哪个工作区。

在仓库的任意目录下，都可以设置、查看或清除该仓库持久保存的活动工作区：

```bash
openwiki workspace use payments
openwiki workspace current
openwiki workspace clear
```

## 另请参阅 {#see-also}

- [编程智能体集成](/oss/openwiki/integrations)
- [代码模式](/oss/openwiki/code-mode)
- [CLI 命令参考](/oss/openwiki/cli-reference)
- [可视化 Wiki](/oss/openwiki/visualize)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/search-and-link.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
