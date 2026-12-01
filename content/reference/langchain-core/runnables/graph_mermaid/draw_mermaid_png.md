---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_mermaid/draw_mermaid_png
title: draw_mermaid_png
kind: function
descriptionZh: 将指定的 Mermaid 语法绘制为 PNG 图像。
qualifiedName: langchain_core.runnables.graph_mermaid.draw_mermaid_png
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_mermaid.py#L317
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将指定的 Mermaid 语法绘制为 PNG 图像。

## 签名 {#signature}

```python
def draw_mermaid_png(mermaid_syntax: str, output_file_path: str | None=None, draw_method: MermaidDrawMethod=MermaidDrawMethod.API, background_color: str | None='white', padding: int=10, max_retries: int=1, retry_delay: float=1.0, base_url: str | None=None, proxies: dict[str, str] | None=None) -> bytes:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="mermaid_syntax"></span>`mermaid_syntax` | `str` | 是 | Mermaid 图形语法。 |
| <span id="output_file_path"></span>`output_file_path` | `str \| None` | 否 | 保存 PNG 图像的路径。 默认值：`None`。 |
| <span id="draw_method"></span>`draw_method` | `MermaidDrawMethod` | 否 | 用于绘图的方式。 默认值：`MermaidDrawMethod.API`。 |
| <span id="background_color"></span>`background_color` | `str \| None` | 否 | 图像的背景颜色。 默认值：`'white'`。 |
| <span id="padding"></span>`padding` | `int` | 否 | 图像周围的留白大小。 默认值：`10`。 |
| <span id="max_retries"></span>`max_retries` | `int` | 否 | 最大重试次数，仅用于 `MermaidDrawMethod.API`。 默认值：`1`。 |
| <span id="retry_delay"></span>`retry_delay` | `float` | 否 | 每次重试之间的等待时间，仅用于 `MermaidDrawMethod.API`。 默认值：`1.0`。 |
| <span id="base_url"></span>`base_url` | `str \| None` | 否 | Mermaid.ink API 的基础 URL。 默认值：`None`。 |
| <span id="proxies"></span>`proxies` | `dict[str, str] \| None` | 否 | 请求使用的 HTTP 或 HTTPS 代理，例如 `{"http": "http://127.0.0.1:7890"}`。 默认值：`None`。 |

## 返回值 {#returns}

`bytes`

PNG 图像的字节数据。
