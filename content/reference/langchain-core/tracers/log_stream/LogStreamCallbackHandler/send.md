---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/send"
title: "send"
qualifiedName: "langchain_core.tracers.log_stream.LogStreamCallbackHandler.send"
descriptionZh: "将一组操作作为一条运行日志补丁发送到流。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L307"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将一组操作作为一条运行日志补丁发送到流。

上游 docstring 将流已关闭时的返回值写为 `False`。固定实现调用 `send_nowait()` 后总是返回 `True`（异常则会传播），不能用返回值判断流是否关闭。

## 签名 {#signature}

~~~python
def send(self, *ops: dict[str, Any]) -> bool:
~~~

## 参数 {#parameters}

- <span id="ops"></span>`*ops: dict[str, Any]`：要发送到流中的 JSON Patch 操作。

## 返回值 {#returns}

`bool`：文档约定发送成功为 `True`、流已关闭为 `False`；固定实现的实际行为见上文。
