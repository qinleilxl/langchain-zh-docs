---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore
title: BaseStore
kind: class
descriptionZh: 支持按命名空间跨线程保存数据的键值存储抽象基类。
qualifiedName: langgraph.store.base.BaseStore
version: 4.3.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L708
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
---

持久化键值存储的抽象基类。

存储可跨线程保存并共享数据与记忆。数据可以按用户 ID、助手 ID 或其他任意命名空间隔离。有的实现还可以通过可选的 `index` 配置支持语义搜索。

## 签名 {#signature}

```python
BaseStore()
```

## 说明 {#description}

**注意：**

是否支持语义搜索取决于具体实现，通常默认关闭。对于支持语义搜索的存储，可以在创建时提供 `index` 配置来开启。未提供时，语义搜索关闭，存储操作中的 `index` 参数不生效。

生存时间（TTL）同样默认关闭。子类必须明确设置 `supports_ttl = True` 才能启用。

## 继承 {#extends}

- `ABC`

## 属性 {#properties}

- `supports_ttl`
- `ttl_config`

## 方法 {#methods}

- [`batch()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/batch)
- [`abatch()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/abatch)
- [`get()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/get)
- [`search()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/search)
- [`put()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/put)
- [`delete()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/delete)
- [`list_namespaces()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/list_namespaces)
- [`aget()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/aget)
- [`asearch()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/asearch)
- [`aput()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/aput)
- [`adelete()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/adelete)
- [`alist_namespaces()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/alist_namespaces)
