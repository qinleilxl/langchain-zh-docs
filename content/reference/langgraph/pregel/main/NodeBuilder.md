---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder
title: NodeBuilder
kind: class
descriptionZh: 用链式方法构建底层 Pregel 节点。
qualifiedName: langgraph.pregel.main.NodeBuilder
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L212
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

用链式方法构建底层 Pregel 节点。

用 `subscribe_only()` 或 `subscribe_to()` 配置触发条件，再用 `do()` 指定执行逻辑，用 `write_to()` 配置输出。可以调用 `build()` 得到 [`PregelNode`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode)，也可以把构建器直接传给 [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel)。

## 签名 {#signature}

```python
NodeBuilder()
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>创建尚未配置通道或执行逻辑的构建器。

## 方法 {#methods}

- <span id="member-subscribe_only-0"></span>[`subscribe_only()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/subscribe_only)：订阅单个通道并把通道值直接用作节点输入，不将它包装成字典。
- <span id="member-subscribe_to-1"></span>[`subscribe_to()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/subscribe_to)：订阅一个或多个通道。
- <span id="member-read_from-2"></span>[`read_from()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/read_from)：把指定通道加入节点输入，不订阅它们，因此它们的更新本身不会触发该节点。
- <span id="member-do-3"></span>[`do()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/do)：指定节点运行的逻辑。
- <span id="member-write_to-4"></span>[`write_to()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/write_to)：配置节点的通道写入。
- <span id="member-meta-5"></span>[`meta()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/meta)：为节点追加标签并合并元数据。
- <span id="member-add_retry_policies-6"></span>[`add_retry_policies()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/add_retry_policies)：向节点追加重试策略。
- <span id="member-add_cache_policy-7"></span>[`add_cache_policy()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/add_cache_policy)：设置节点结果的缓存策略，替换此前通过构建器设置的策略。
- <span id="member-set_timeout-8"></span>[`set_timeout()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/set_timeout)：设置每次节点执行尝试的超时策略。
- <span id="member-build-9"></span>[`build()`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/build)：根据已配置的输入通道、触发条件、执行逻辑和写入策略构建节点。
