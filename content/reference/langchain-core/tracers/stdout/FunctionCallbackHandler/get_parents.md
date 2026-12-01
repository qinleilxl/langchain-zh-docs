---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler/get_parents"
title: "get_parents"
qualifiedName: "langchain_core.tracers.stdout.FunctionCallbackHandler.get_parents"
descriptionZh: "获取运行的所有可找到的祖先。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py#L69"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取运行的所有可找到的祖先。

从直接父运行开始，沿父运行 ID 在追踪器的映射中向上查找；若中途找不到父运行，便停止。

## 签名 {#signature}

~~~python
def get_parents(self, run: Run) -> list[Run]:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Run`：要查找其祖先的运行。

## 返回值 {#returns}

`list[Run]`：从最近到最远排列的父运行列表。
