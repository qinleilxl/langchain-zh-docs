---
source: https://reference.langchain.com/python/deepagents/middleware/_video/extract_video_frames
title: extract_video_frames
kind: function
descriptionZh: 从视频的原始字节中按指定频率采样并解码视频帧。
qualifiedName: deepagents.middleware._video.extract_video_frames
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_video.py#L119
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

从视频的原始字节中按指定频率采样并解码视频帧。

## 签名 {#signature}

```python
extract_video_frames(
    content: bytes,
    *,
    offset_seconds: float,
    duration_seconds: float,
    sampling_rate: float,
) -> list[ContentBlock]
```

## 参数 {#parameters}

- `content`：视频文件的原始字节，例如后端读取返回的数据。
- `offset_seconds`：开始采样的位置，单位为秒，不能为负数。
- `duration_seconds`：要采样的时长，单位为秒，必须大于零。
- `sampling_rate`：每秒输出的帧数，必须大于零。

## 返回值 {#returns}

交替排列的 `ContentBlock` 列表：每帧先返回一个介绍该帧的文本块，再返回一个 JPEG `image` 内容块。不返回原始视频字节。

## 异常 {#raises}

如果 PyAV 无法打开输入、指定范围内没有可解码的帧，或打开文件前参数校验失败，则抛出 [`VideoExtractionError`](https://reference.langchain.com/python/deepagents/middleware/_video/VideoExtractionError)。
