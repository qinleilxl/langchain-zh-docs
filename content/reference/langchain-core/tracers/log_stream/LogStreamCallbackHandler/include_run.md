---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/include_run"
title: "include_run"
qualifiedName: "langchain_core.tracers.log_stream.LogStreamCallbackHandler.include_run"
descriptionZh: "判断是否将某次运行纳入子运行日志。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L387"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断是否将某次运行纳入子运行日志。

根运行始终返回 `False`，因为其状态单独记录。未指定任何纳入条件时默认纳入；指定一个或多个条件时，名称、类型、标签中任一匹配即可进入下一步。命中任何排除条件均不纳入。

## 签名 {#signature}

~~~python
def include_run(self, run: Run) -> bool:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Run`：要检查的 `Run`。

## 返回值 {#returns}

应将该运行纳入日志时为 `True`，否则为 `False`。
