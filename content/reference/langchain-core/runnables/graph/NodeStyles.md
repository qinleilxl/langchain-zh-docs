---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/NodeStyles
title: NodeStyles
kind: class
descriptionZh: 定义不同类型节点所用的十六进制颜色及样式。
qualifiedName: langchain_core.runnables.graph.NodeStyles
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L159
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义不同类型节点所用的十六进制颜色及样式。

## 签名 {#signature}

```python
@dataclass
class NodeStyles:
    default: str = 'fill:#f2f0ff,line-height:1.2'
    first: str = 'fill-opacity:0'
    last: str = 'fill:#bfb6fc'
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="default"></span>`default` | `str` | 否 | 普通节点使用的默认颜色。 默认值：`'fill:#f2f0ff,line-height:1.2'`。 |
| <span id="first"></span>`first` | `str` | 否 | 第一个节点使用的颜色。 默认值：`'fill-opacity:0'`。 |
| <span id="last"></span>`last` | `str` | 否 | 最后一个节点使用的颜色。 默认值：`'fill:#bfb6fc'`。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    default: str = 'fill:#f2f0ff,line-height:1.2',
    first: str = 'fill-opacity:0',
    last: str = 'fill:#bfb6fc',
) -> None
```

| 名称 | 类型 |
| ------ | ------ |
| `default` | `str` |
| `first` | `str` |
| `last` | `str` |

## 属性 {#properties}

- <span id="member-default-0"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/graph/NodeStyles/default)
- <span id="member-first-1"></span>[`first`](https://reference.langchain.com/python/langchain-core/runnables/graph/NodeStyles/first)
- <span id="member-last-2"></span>[`last`](https://reference.langchain.com/python/langchain-core/runnables/graph/NodeStyles/last)
