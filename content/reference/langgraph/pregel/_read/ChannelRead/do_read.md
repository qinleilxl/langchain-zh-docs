---
source: https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/do_read
title: do_read
kind: method
descriptionZh: 调用 Pregel 运行上下文提供的通道读取函数。
qualifiedName: langgraph.pregel._read.ChannelRead.do_read
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L73
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

调用 Pregel 运行上下文提供的通道读取函数。

## 签名 {#signature}

```python
def do_read(
    config: RunnableConfig,
    *,
    select: str | list[str],
    fresh: bool = False,
    mapper: Callable[[Any], Any] | None = None,
) -> Any: ...
```

## 参数 {#parameters}

- `config`：包含 `CONFIG_KEY_READ` 的当前运行配置。
- `select`：要读取的单个通道名，或通道名列表。
- `fresh`：是否在读取时计入当前任务尚未提交的写入。默认使用本步骤的通道快照。
- `mapper`：可选的转换函数。读取通道后，先用它转换读到的值，再返回结果。

## 返回值 {#returns}

单个通道的值、多个通道的值字典，或由 `mapper` 转换后的结果。

## 异常 {#raises}

未配置读取函数时引发 `RuntimeError`。请在 Pregel 进程上下文中调用。
