---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus
title: jsonplus
kind: module
descriptionZh: 以 MessagePack 为主要格式的检查点序列化实现，兼容旧版 JSON 数据。
qualifiedName: langgraph.checkpoint.serde.jsonplus
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

以 MessagePack 为主要格式的检查点序列化实现，兼容旧版 JSON 数据。

## 属性和常量 {#attribute}

- <span id="member-AllowedMsgpackModules-0"></span>[`AllowedMsgpackModules`](https://reference.langchain.com/python/langgraph.checkpoint/serde/_msgpack/AllowedMsgpackModules)：`Iterable[tuple[str, ...] | type]`。MessagePack 允许名单的数据类型：元素可以是类对象，也可以是由模块路径和符号名组成的字符串元组。
- <span id="member-LC_REVIVER-1"></span>[`LC_REVIVER`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/LC_REVIVER)：用于还原 LangChain 核心对象的 `Reviver` 实例。
- <span id="member-EMPTY_BYTES-2"></span>[`EMPTY_BYTES`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EMPTY_BYTES)：`bytes`。空字节串，用作 `None` 序列化后的数据部分。
- <span id="member-logger-3"></span>[`logger`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/logger)：用于记录反序列化诊断信息的模块日志记录器。
- <span id="member-EXT_CONSTRUCTOR_SINGLE_ARG-4"></span>[`EXT_CONSTRUCTOR_SINGLE_ARG`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_CONSTRUCTOR_SINGLE_ARG)：`int`。表示采用单个参数重建对象的 MessagePack 扩展类型编号。
- <span id="member-EXT_CONSTRUCTOR_POS_ARGS-5"></span>[`EXT_CONSTRUCTOR_POS_ARGS`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_CONSTRUCTOR_POS_ARGS)：`int`。表示采用位置参数重建对象的 MessagePack 扩展类型编号。
- <span id="member-EXT_CONSTRUCTOR_KW_ARGS-6"></span>[`EXT_CONSTRUCTOR_KW_ARGS`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_CONSTRUCTOR_KW_ARGS)：`int`。表示采用关键字参数重建对象的 MessagePack 扩展类型编号。
- <span id="member-EXT_METHOD_SINGLE_ARG-7"></span>[`EXT_METHOD_SINGLE_ARG`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_METHOD_SINGLE_ARG)：`int`。表示带有单个方法参数的 MessagePack 扩展记录的类型编号。
- <span id="member-EXT_PYDANTIC_V1-8"></span>[`EXT_PYDANTIC_V1`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_PYDANTIC_V1)：`int`。用于 Pydantic v1 模型的 MessagePack 扩展类型编号。
- <span id="member-EXT_PYDANTIC_V2-9"></span>[`EXT_PYDANTIC_V2`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_PYDANTIC_V2)：`int`。用于 Pydantic v2 模型的 MessagePack 扩展类型编号。
- <span id="member-EXT_NUMPY_ARRAY-10"></span>[`EXT_NUMPY_ARRAY`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_NUMPY_ARRAY)：`int`。用于 NumPy 数组的 MessagePack 扩展类型编号。
- <span id="member-EXT_DELTA_SNAPSHOT-11"></span>[`EXT_DELTA_SNAPSHOT`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/EXT_DELTA_SNAPSHOT)：`int`。用于保存增量通道快照的 MessagePack 扩展类型编号。

## 函数 {#function}

- <span id="member-emit_serde_event-0"></span>[`emit_serde_event`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/emit_serde_event)：向所有已注册的监听器发送序列化事件。

## 类和协议 {#class}

- <span id="member-SerializerProtocol-0"></span>[`SerializerProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/base/SerializerProtocol)：对象序列化和反序列化的协议，数据与类型标签一起传递。
- <span id="member-SendProtocol-1"></span>[`SendProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol)：描述向指定节点发送数据时所需的结构，与 `Send` 的相应接口一致。
- <span id="member-Item-2"></span>[`Item`](https://reference.langchain.com/python/langgraph.store/base/Item)：本模块导入的存储条目类型；链接指向该类型的定义。
- <span id="member-JsonPlusSerializer-3"></span>[`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer)：基于 `ormsgpack` 的序列化器，支持可选的备用序列化方式。
- <span id="member-InvalidModuleError-4"></span>[`InvalidModuleError`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/InvalidModuleError)：当反序列化要使用的模块或符号不在允许名单中时抛出的异常。
