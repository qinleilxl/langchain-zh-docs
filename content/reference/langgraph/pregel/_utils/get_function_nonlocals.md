---
source: https://reference.langchain.com/python/langgraph/pregel/_utils/get_function_nonlocals
title: get_function_nonlocals
kind: function
descriptionZh: 找出函数从自身作用域之外引用的值。
qualifiedName: langgraph.pregel._utils.get_function_nonlocals
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_utils.py#L161
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

找出函数从自身作用域之外引用的值。

## 签名 {#signature}

```python
def get_function_nonlocals(func: Callable) -> list[Any]: ...
```

## 参数 {#parameters}

- <span id="func"></span>`func`：要检查的函数或绑定方法。

## 返回值 {#returns}

捕获的闭包单元值，以及根据函数字节码发现的全局值和属性路径上的值。分析可能纳入函数本次实际运行没有访问的值；对不支持的可调用对象返回空列表。
