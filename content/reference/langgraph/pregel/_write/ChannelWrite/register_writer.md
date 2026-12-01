---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite/register_writer
title: register_writer
kind: method
descriptionZh: 把 Runnable 标记为写入器，供 is_writer() 识别。
qualifiedName: langgraph.pregel._write.ChannelWrite.register_writer
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L158
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把 Runnable 标记为写入器，供 `is_writer()` 识别。

## 签名 {#signature}

```python
def register_writer(
    runnable: R,
    static: Sequence[tuple[ChannelWriteEntry | Send, str | None]] | None = None,
) -> R: ...
```

## 参数 {#parameters}

- `runnable`：要标记的 Runnable。
- `static`：供静态分析使用的可选写入声明。每项由写入条目或 `Send` 对象及一个可选标签组成。

## 返回值 {#returns}

已标记的同一个 Runnable。

## 说明 {#notes}

`ChannelWrite` 实例自动被识别为写入器，无需再次标记。
