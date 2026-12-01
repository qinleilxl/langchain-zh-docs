---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict
title: PersistentDict
kind: class
descriptionZh: 将内容保存在内存中并可写入磁盘的字典，接口设计参考 shelve 和 anydbm。
qualifiedName: langgraph.checkpoint.memory.PersistentDict
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L637
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将内容保存在内存中并可写入磁盘的字典，接口设计参考 `shelve` 和 `anydbm`。

日常操作直接在内存中进行。与 `gdbm` 的快速模式类似，只有在关闭字典或调用 `sync()` 时才写入磁盘。

上游类说明同时列出 Pickle、JSON 和 CSV 格式以及自动识别输入格式；本版本的实际 `dump()` 与 `load()` 实现仅支持 Pickle。

改编自[支持多种标准文件格式的持久化字典](https://code.activestate.com/recipes/576642-persistent-dict-with-multiple-standard-file-format/)。

## 签名 {#signature}

```python
class PersistentDict(defaultdict)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(self, *args: Any, filename: str, **kwds: Any) -> None
```

`filename` 是必填的仅限关键字参数。`*args` 和 `**kwds` 会传递给 `defaultdict`。

## 属性 {#properties}

- <span id="member-flag-0"></span>[`flag`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/flag)：文件访问模式，初始值为 `"c"`。
- <span id="member-mode-1"></span>[`mode`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/mode)：同步写入后要设置的文件权限，初始值为 `None`。
- <span id="member-format-2"></span>[`format`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/format)：持久化使用的数据格式，初始值为 `"pickle"`。
- <span id="member-filename-3"></span>[`filename`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/filename)：持久化目标的文件名，在构造时传入。

## 方法 {#methods}

- <span id="member-sync-0"></span>[`sync()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/sync)：把字典写入磁盘。
- <span id="member-close-1"></span>[`close()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/close)：先同步字典内容，然后清空内存中的字典。
- <span id="member-dump-2"></span>[`dump()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/dump)：将字典序列化写入已打开的文件对象。
- <span id="member-load-3"></span>[`load()`](https://reference.langchain.com/python/langgraph.checkpoint/memory/PersistentDict/load)：从配置的文件恢复字典并更新内存中的内容。
