---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_ascii
title: graph_ascii
kind: module
descriptionZh: 将有向无环图绘制为 ASCII 图形。
qualifiedName: langchain_core.runnables.graph_ascii
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_ascii.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将有向无环图绘制为 ASCII 图形。

改编自 [DVC 的 ASCII 图形实现](https://github.com/iterative/dvc/blob/main/dvc/dagascii.py)。

## 函数 {#functions}

- <span id="member-draw_ascii-0"></span>[`draw_ascii`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/draw_ascii)：构建有向无环图（DAG），并用 ASCII 字符绘制。

## 类 {#classes}

- <span id="member-LangEdge-0"></span>[`LangEdge`](https://reference.langchain.com/python/langchain-core/runnables/graph/Edge)：图中连接两个节点的边。
- <span id="member-VertexViewer-1"></span>[`VertexViewer`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/VertexViewer)：图中顶点的显示对象。
- <span id="member-AsciiCanvas-2"></span>[`AsciiCanvas`](https://reference.langchain.com/python/langchain-core/runnables/graph_ascii/AsciiCanvas)：用于绘制 ASCII 图形的类。
