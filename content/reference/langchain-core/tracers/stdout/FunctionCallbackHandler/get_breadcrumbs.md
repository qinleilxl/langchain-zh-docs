---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler/get_breadcrumbs"
title: "get_breadcrumbs"
qualifiedName: "langchain_core.tracers.stdout.FunctionCallbackHandler.get_breadcrumbs"
descriptionZh: "构造运行的层级路径（breadcrumbs）。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

构造运行的层级路径（breadcrumbs）。

父运行从最外层排到当前运行，各段使用 `运行类型:运行名` 的格式，以 ` > ` 分隔。父链出现缺失节点时，只使用能够找到的祖先。

## 签名 {#signature}

~~~python
def get_breadcrumbs(self, run: Run) -> str:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Run`：要生成层级路径的运行。

## 返回值 {#returns}

`str`：该运行的层级路径字符串。
