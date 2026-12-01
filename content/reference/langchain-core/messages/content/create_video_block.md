---
source: https://reference.langchain.com/python/langchain-core/messages/content/create_video_block
title: create_video_block
kind: function
descriptionZh: 创建一个 `VideoContentBlock`。
qualifiedName: langchain_core.messages.content.create_video_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L1086
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个 `VideoContentBlock`。

## 签名 {#signature}

```python
def create_video_block(
    *,
    url: str | None=None,
    base64: str | None=None,
    file_id: str | None=None,
    mime_type: str | None=None,
    id: str | None=None,
    index: int | str | None=None,
    **kwargs: Any,
) -> VideoContentBlock: ...
```

## 说明 {#description}

**说明**

如果未提供 `id`，LangChain 会自动生成 UUID4，并加上 `'lc_'` 前缀，表明它是由 LangChain 生成的 ID。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="url"></span>`url` | `str \| None` | 否 | 可用于访问这段视频数据的 URL。 默认值：`None`。 |
| <span id="base64"></span>`base64` | `str \| None` | 否 | Base64 编码的视频数据。 默认值：`None`。 |
| <span id="file_id"></span>`file_id` | `str \| None` | 否 | 文件存储系统中视频文件的 ID。 默认值：`None`。 |
| <span id="mime_type"></span>`mime_type` | `str \| None` | 否 | 视频的 MIME 类型。提供 Base64 数据时必填。 默认值：`None`。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 内容块的标识符。如果未提供，则自动生成。 默认值：`None`。 |
| <span id="index"></span>`index` | `int \| str \| None` | 否 | 内容块在汇总响应中的索引，用于流式传输。 默认值：`None`。 |

## 返回值 {#returns}

`VideoContentBlock`

格式正确的 `VideoContentBlock`。

## 异常 {#raises}

- `ValueError`：未提供视频来源，或提供了 `base64` 但未指定 `mime_type`。
