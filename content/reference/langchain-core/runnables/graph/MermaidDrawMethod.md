---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/MermaidDrawMethod
title: MermaidDrawMethod
kind: class
descriptionZh: Mermaid 支持的多种绘制方式的枚举。
qualifiedName: langchain_core.runnables.graph.MermaidDrawMethod
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L174
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

Mermaid 支持的多种绘制方式的枚举。

## 签名 {#signature}

```python
class MermaidDrawMethod(Enum):
    ...

MermaidDrawMethod()
```

## 继承关系 {#extends}

- `Enum`

## 属性 {#properties}

- <span id="member-PYPPETEER-0"></span>[`PYPPETEER`](https://reference.langchain.com/python/langchain-core/runnables/graph/MermaidDrawMethod/PYPPETEER)：使用 Pyppeteer 在浏览器中渲染图形。
- <span id="member-API-1"></span>[`API`](https://reference.langchain.com/python/langchain-core/runnables/graph/MermaidDrawMethod/API)：通过 Mermaid.INK API 渲染图形。此方式由服务返回图像。
