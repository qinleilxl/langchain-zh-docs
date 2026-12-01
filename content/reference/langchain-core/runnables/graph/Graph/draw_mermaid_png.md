---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/draw_mermaid_png
title: draw_mermaid_png
kind: method
descriptionZh: 使用 Mermaid 将图绘制为 PNG 图像。
qualifiedName: langchain_core.runnables.graph.Graph.draw_mermaid_png
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L635
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用 Mermaid 将图绘制为 PNG 图像。

## 签名 {#signature}

```python
def draw_mermaid_png(self, *, curve_style: CurveStyle=CurveStyle.LINEAR, node_colors: NodeStyles | None=None, wrap_label_n_words: int=9, output_file_path: str | None=None, draw_method: MermaidDrawMethod=MermaidDrawMethod.API, background_color: str='white', padding: int=10, max_retries: int=1, retry_delay: float=1.0, frontmatter_config: dict[str, Any] | None=None, base_url: str | None=None, proxies: dict[str, str] | None=None) -> bytes:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="curve_style"></span>`curve_style` | `CurveStyle` | 否 | 图中边的样式。 默认值：`CurveStyle.LINEAR`。 |
| <span id="node_colors"></span>`node_colors` | `NodeStyles \| None` | 否 | 各类节点的颜色。 默认值：`None`。 |
| <span id="wrap_label_n_words"></span>`wrap_label_n_words` | `int` | 否 | 标签换行的词数设置。上游参数说明称“节点标签”，固定源码实际将其用于边标签。 默认值：`9`。 |
| <span id="output_file_path"></span>`output_file_path` | `str \| None` | 否 | 保存图像的路径。若为 `None`，则不保存图像。 默认值：`None`。 |
| <span id="draw_method"></span>`draw_method` | `MermaidDrawMethod` | 否 | 绘制图形的方法。 默认值：`MermaidDrawMethod.API`。 |
| <span id="background_color"></span>`background_color` | `str` | 否 | 图像的背景颜色。 默认值：`'white'`。 |
| <span id="padding"></span>`padding` | `int` | 否 | 图形周围的留白大小。 默认值：`10`。 |
| <span id="max_retries"></span>`max_retries` | `int` | 否 | 最大重试次数，仅用于 `MermaidDrawMethod.API`。 默认值：`1`。 |
| <span id="retry_delay"></span>`retry_delay` | `float` | 否 | 每次重试之间的等待时间，仅用于 `MermaidDrawMethod.API`。 默认值：`1.0`。 |
| <span id="frontmatter_config"></span>`frontmatter_config` | `dict[str, Any] \| None` | 否 | Mermaid 的前置配置，可用于定制主题及样式。配置会被转换为 YAML，添加至 Mermaid 图定义的开头。详见 [Mermaid 配置文档](https://mermaid.js.org/config/configuration.html)。配置示例见下方。 默认值：`None`。 |
| <span id="base_url"></span>`base_url` | `str \| None` | 否 | 通过 API 渲染时使用的 Mermaid 服务器基础 URL。 默认值：`None`。 |
| <span id="proxies"></span>`proxies` | `dict[str, str] \| None` | 否 | 请求使用的 HTTP 或 HTTPS 代理，例如 `{"http": "http://127.0.0.1:7890"}`。 默认值：`None`。 |

## 返回值 {#returns}

`bytes`

PNG 图像的字节数据。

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
