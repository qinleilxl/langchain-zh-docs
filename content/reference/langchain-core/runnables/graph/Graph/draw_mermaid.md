---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_mermaid
title: draw_mermaid
kind: method
descriptionZh: 将图绘制为 Mermaid 语法字符串。
qualifiedName: langchain_core.runnables.graph.Graph.draw_mermaid
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L580
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将图绘制为 Mermaid 语法字符串。

## 签名 {#signature}

```python
def draw_mermaid(self, *, with_styles: bool=True, curve_style: CurveStyle=CurveStyle.LINEAR, node_colors: NodeStyles | None=None, wrap_label_n_words: int=9, frontmatter_config: dict[str, Any] | None=None) -> str:
    ...
```

## 说明 {#description}

返回值：Mermaid 语法字符串。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="with_styles"></span>`with_styles` | `bool` | 否 | 是否在输出语法中包含样式。 默认值：`True`。 |
| <span id="curve_style"></span>`curve_style` | `CurveStyle` | 否 | 图中边的样式。 默认值：`CurveStyle.LINEAR`。 |
| <span id="node_colors"></span>`node_colors` | `NodeStyles \| None` | 否 | 各类节点的颜色。 默认值：`None`。 |
| <span id="wrap_label_n_words"></span>`wrap_label_n_words` | `int` | 否 | 标签换行的词数设置。上游参数说明称“节点标签”，固定源码实际将其用于边标签。 默认值：`9`。 |
| <span id="frontmatter_config"></span>`frontmatter_config` | `dict[str, Any] \| None` | 否 | Mermaid 的前置配置，可用于定制主题及样式。配置会被转换为 YAML，添加至 Mermaid 图定义的开头。详见 [Mermaid 配置文档](https://mermaid.js.org/config/configuration.html)。配置示例见下方。 默认值：`None`。 |

## Mermaid 前置配置示例 {#frontmatter-config-example}

```python
{
    "config": {
        "theme": "neutral",
        "look": "handDrawn",
        "themeVariables": {"primaryColor": "#e2e2e2"},
    }
}
```
