---
source: https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock
title: VideoContentBlock
kind: class
descriptionZh: 视频数据。
qualifiedName: langchain_core.messages.content.VideoContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L576
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

视频数据。

**工厂函数**

也可以通过工厂函数 `create_video_block` 创建 `VideoContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class VideoContentBlock(TypedDict):
    type: Literal['video']
    id: NotRequired[str]
    file_id: NotRequired[str]
    mime_type: NotRequired[str]
    index: NotRequired[int | str]
    url: NotRequired[str]
    base64: NotRequired[str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['video'],
    id: NotRequired[str],
    file_id: NotRequired[str],
    mime_type: NotRequired[str],
    index: NotRequired[int | str],
    url: NotRequired[str],
    base64: NotRequired[str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['video']` |
| `id` | `NotRequired[str]` |
| `file_id` | `NotRequired[str]` |
| `mime_type` | `NotRequired[str]` |
| `index` | `NotRequired[int \| str]` |
| `url` | `NotRequired[str]` |
| `base64` | `NotRequired[str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['video']`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/id)
- <span id="member-file_id-2"></span>[`file_id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/file_id)
- <span id="member-mime_type-3"></span>[`mime_type: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/mime_type)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/index)
- <span id="member-url-5"></span>[`url: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/url)
- <span id="member-base64-6"></span>[`base64: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/base64)
- <span id="member-extras-7"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock/extras)
