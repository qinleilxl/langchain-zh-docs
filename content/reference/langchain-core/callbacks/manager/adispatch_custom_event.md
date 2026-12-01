---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/adispatch_custom_event"
title: "adispatch_custom_event"
qualifiedName: "langchain_core.callbacks.manager.adispatch_custom_event"
descriptionZh: "向处理器分发自定义事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2591"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向处理器分发自定义事件。

## 签名 {#signature}

```python
async def adispatch_custom_event(
    name: str,
    data: Any,
    *,
    config: RunnableConfig | None = None,
) -> None:
    ...
```

## 说明 {#description}

**示例**

```python
from langchain_core.callbacks import (
    AsyncCallbackHandler,
    adispatch_custom_event
)
from langchain_core.runnable import RunnableLambda

class CustomCallbackManager(AsyncCallbackHandler):
    async def on_custom_event(
        self,
        name: str,
        data: Any,
        *,
        run_id: UUID,
        tags: list[str] | None = None,
        metadata: dict[str, Any] | None = None,
        **kwargs: Any,
    ) -> None:
        print(f"Received custom event: {name} with data: {data}")

callback = CustomCallbackManager()

async def foo(inputs):
    await adispatch_custom_event("my_event", {"bar": "buzz})
    return inputs

foo_ = RunnableLambda(foo)
await foo_.ainvoke({"a": "1"}, {"callbacks": [CustomCallbackManager()]})
```

**示例：配合流式事件使用**

```python
from langchain_core.callbacks import (
    AsyncCallbackHandler,
    adispatch_custom_event
)
from langchain_core.runnable import RunnableLambda

class CustomCallbackManager(AsyncCallbackHandler):
    async def on_custom_event(
        self,
        name: str,
        data: Any,
        *,
        run_id: UUID,
        tags: list[str] | None = None,
        metadata: dict[str, Any] | None = None,
        **kwargs: Any,
    ) -> None:
        print(f"Received custom event: {name} with data: {data}")

callback = CustomCallbackManager()

async def foo(inputs):
    await adispatch_custom_event("event_type_1", {"bar": "buzz})
    await adispatch_custom_event("event_type_2", 5)
    return inputs

foo_ = RunnableLambda(foo)

async for event in foo_.ainvoke_stream(
    {"a": "1"},
    version="v2",
    config={"callbacks": [CustomCallbackManager()]}
):
    print(event)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 自定义事件的名称。 |
| <span id="data"></span>`data` | `Any` | 是 | 自定义事件携带的数据。格式不限，建议使用可序列化为 JSON 的值，以免下游出现序列化问题，但接口不强制要求。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 可选的配置对象。它与异步接口对应，在同步调用中并非必填。默认值：`None`。 |

## 异常 {#raises}

- `RuntimeError`：没有可与该事件关联的父级运行 ID 时抛出。

**上游示例说明：** 两段示例均原样保留，`"buzz` 缺少闭合引号，且 `RunnableLambda` 的导入路径应为 `langchain_core.runnables`。第二段意在调用 `astream_events(..., version="v2")`，并非 `ainvoke_stream`。请在异步上下文中执行；若未启用延迟求值注解，还需先导入 `Any` 和 `UUID`。
