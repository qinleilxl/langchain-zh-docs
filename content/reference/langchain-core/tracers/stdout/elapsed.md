---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout/elapsed"
title: "elapsed"
qualifiedName: "langchain_core.tracers.stdout.elapsed"
descriptionZh: "计算并格式化运行耗时。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py#L30"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

计算并格式化运行耗时。

以 `end_time - start_time` 计算耗时。小于 1 秒时以毫秒表示，取到整数位；否则以秒表示，保留两位小数。

## 签名 {#signature}

~~~python
def elapsed(run: Any) -> str:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Any`：带有 `start_time` 和 `end_time` 属性的对象。

## 返回值 {#returns}

`str`：以秒表示的运行耗时；小于 1 秒时以毫秒表示。
