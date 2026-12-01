---
source: https://reference.langchain.com/python/langgraph/runtime/RunControl
title: RunControl
kind: class
descriptionZh: 在一次运行中发出协作式停止请求，让图有序收尾。
qualifiedName: langgraph.runtime.RunControl
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/runtime.py#L79
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

提供单次运行范围内的控制接口，可请求图以协作方式有序停止。

此对象只用于一次图运行。每次运行应新建一个 `RunControl`；调用过 `request_drain()` 的对象会一直保留停止请求，不能直接复用。

可以从任意线程发出请求：此信号只需写入一个属性，因此无须加锁。如果以后添加更多可变状态，则需要加入同步机制。

## 签名 {#signature}

```python
RunControl(
    self,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
) -> None
```


## 属性 {#properties}

- `drain_requested`
- `drain_reason`

## 方法 {#methods}

- [`request_drain()`](https://reference.langchain.com/python/langgraph/runtime/RunControl/request_drain)
