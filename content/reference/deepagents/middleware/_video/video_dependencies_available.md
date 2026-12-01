---
source: https://reference.langchain.com/python/deepagents/middleware/_video/video_dependencies_available
title: video_dependencies_available
kind: function
descriptionZh: 判断视频功能的可选依赖是否可用。
qualifiedName: deepagents.middleware._video.video_dependencies_available
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_video.py#L40
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

判断视频功能的可选依赖是否可用。

函数使用 `importlib.util.find_spec` 检查能否找到 `av` 和 Pillow，并不会实际导入它们。依赖能找到但安装损坏时，例如编译扩展无法加载，检查仍会报告可用；实际提取时会抛出带有 `MISSING_VIDEO_HINT` 提示的 [`VideoExtractionError`](https://reference.langchain.com/python/deepagents/middleware/_video/VideoExtractionError)。

## 签名 {#signature}

```python
video_dependencies_available() -> bool
```

## 返回值 {#returns}

能找到 `av` 和 `PIL.Image` 时返回 `True`，否则返回 `False`。
