---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/enable_capture_offload
title: enable_capture_offload
kind: property
descriptionZh: 控制 FilesystemMiddleware 是否可直接在沙箱中捕获并留存较大的 execute 输出。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.enable_capture_offload
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1619
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

控制 `FilesystemMiddleware` 是否可直接在沙箱中捕获并留存较大的 `execute` 输出。为 `True` 时仅把预览返回给智能体进程，避免大段输出往返传输。默认为 `False`，因为并非所有沙箱镜像都提供所需的 Shell 和 coreutils；已知兼容的子类可开启。关闭时，`execute_with_offload()` 原样转交命令，中间件先获取内联结果，再按通用机制移出较长的结果。

## 签名 {#signature}

```python
enable_capture_offload: bool = False
```
