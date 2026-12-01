---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite/do_write
title: do_write
kind: method
descriptionZh: 校验并提交一组写入。
qualifiedName: langgraph.pregel._write.ChannelWrite.do_write
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L105
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

校验并提交一组写入。

## 签名 {#signature}

```python
def do_write(
    config: RunnableConfig,
    writes: Sequence[ChannelWriteEntry | ChannelWriteTupleEntry | Send],
    allow_passthrough: bool = True,
) -> None: ...
```

## 参数 {#parameters}

- `config`：包含 `CONFIG_KEY_SEND` 回调的运行配置。
- `writes`：要写入的条目序列。条目可以是通道写入、映射生成的多项写入，或用于调度任务的 `Send` 对象。
- `allow_passthrough`：是否允许写入项中仍保留 `PASSTHROUGH`。设置为 `False` 时，调用方必须先替换该标记。

## 返回值 {#returns}

无返回值。已组装的写入交给配置中的回调。

## 异常 {#raises}

直接向保留通道 `TASKS` 写入，或在不允许时传入未替换的 `PASSTHROUGH`，会引发 `InvalidUpdateError`。不支持的写入项类型会引发 `ValueError`。
