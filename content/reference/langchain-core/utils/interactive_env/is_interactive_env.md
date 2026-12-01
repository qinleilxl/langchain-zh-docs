---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/interactive_env/is_interactive_env"
title: "is_interactive_env"
qualifiedName: "langchain_core.utils.interactive_env.is_interactive_env"
descriptionZh: "通过检查 sys.ps2 判断当前会话是否具有交互式提示符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/interactive_env.py#L6"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

通过检查 `sys.ps2` 判断当前会话是否具有交互式提示符。

上游以 IPython 或 Jupyter 为例；这里实际检查的是 `sys.ps2`，不专门识别某个程序。

## 签名 {#signature}

~~~python
is_interactive_env() -> bool
~~~

## 返回值 {#returns}

`bool`：如果当前 `sys` 模块有 `ps2` 属性，则返回 `True`；否则返回 `False`。
