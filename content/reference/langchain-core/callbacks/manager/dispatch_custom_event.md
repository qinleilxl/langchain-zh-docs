---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/dispatch_custom_event"
title: "dispatch_custom_event"
qualifiedName: "langchain_core.callbacks.manager.dispatch_custom_event"
descriptionZh: "分发自定义事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2710"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

分发自定义事件。

## 签名 {#signature}

```python
def dispatch_custom_event(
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
from langchain_core.callbacks import BaseCallbackHandler
from langchain_core.callbacks import dispatch_custom_event
from langchain_core.runnable import RunnableLambda

class CustomCallbackManager(BaseCallbackHandler):
    def on_custom_event(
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

def foo(inputs):
    dispatch_custom_event("my_event", {"bar": "buzz})
    return inputs

foo_ = RunnableLambda(foo)
foo_.invoke({"a": "1"}, {"callbacks": [CustomCallbackManager()]})
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 自定义事件的名称。 |
| <span id="data"></span>`data` | `Any` | 是 | 自定义事件携带的数据。格式不限，建议使用可序列化为 JSON 的值，以免下游出现序列化问题，但接口不强制要求。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 可选的配置对象。它与异步接口对应，在同步调用中并非必填。默认值：`None`。 |

## 异常 {#raises}

- `RuntimeError`：没有可与该事件关联的父级运行 ID 时抛出。

**上游示例说明：** 示例原样保留，其中 `"buzz` 缺少闭合引号，且 `RunnableLambda` 的导入路径应为 `langchain_core.runnables`。若在未启用延迟求值注解的文件中运行，还需先导入 `Any` 和 `UUID`。
