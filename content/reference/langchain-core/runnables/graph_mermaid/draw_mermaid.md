---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_mermaid/draw_mermaid
title: draw_mermaid
kind: function
descriptionZh: 根据提供的数据绘制 Mermaid 图。
qualifiedName: langchain_core.runnables.graph_mermaid.draw_mermaid
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_mermaid.py#L86
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据提供的数据绘制 Mermaid 图。

## 签名 {#signature}

```python
def draw_mermaid(nodes: dict[str, Node], edges: list[Edge], *, first_node: str | None=None, last_node: str | None=None, with_styles: bool=True, curve_style: CurveStyle=CurveStyle.LINEAR, node_styles: NodeStyles | None=None, wrap_label_n_words: int=9, frontmatter_config: dict[str, Any] | None=None) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="nodes"></span>`nodes` | `dict[str, Node]` | 是 | 图中节点的标识符列表。 |
| <span id="edges"></span>`edges` | `list[Edge]` | 是 | 边的列表。每条边包含源、目标和数据。 |
| <span id="first_node"></span>`first_node` | `str \| None` | 否 | 第一个节点的标识符。 默认值：`None`。 |
| <span id="last_node"></span>`last_node` | `str \| None` | 否 | 最后一个节点的标识符。 默认值：`None`。 |
| <span id="with_styles"></span>`with_styles` | `bool` | 否 | 是否在图中包含样式。 默认值：`True`。 |
| <span id="curve_style"></span>`curve_style` | `CurveStyle` | 否 | 图中边的曲线样式。 默认值：`CurveStyle.LINEAR`。 |
| <span id="node_styles"></span>`node_styles` | `NodeStyles \| None` | 否 | 不同节点类型的颜色。 默认值：`None`。 |
| <span id="wrap_label_n_words"></span>`wrap_label_n_words` | `int` | 否 | 边标签每行最多显示的词数。 默认值：`9`。 |
| <span id="frontmatter_config"></span>`frontmatter_config` | `dict[str, Any] \| None` | 否 | Mermaid 的前置配置，可用于定制主题及样式。配置会被转换为 YAML，添加至 Mermaid 图定义的开头。详见 [Mermaid 配置文档](https://mermaid.js.org/config/configuration.html)。配置示例见下方。 默认值：`None`。 |

## 返回值 {#returns}

`str`

Mermaid 图形语法。
