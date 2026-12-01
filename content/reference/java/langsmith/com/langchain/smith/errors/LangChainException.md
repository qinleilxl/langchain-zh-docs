---
title: LangChainException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainException
status: translated
qualifiedName: com.langchain.smith.errors.LangChainException
descriptionZh: LangSmith Java SDK 的运行时异常基类。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/LangChainException.kt#L1
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

这是 SDK 的运行时异常基类，继承 `RuntimeException`。

## 签名

```java
open public class LangChainException
```

## 构造函数

```java
public LangChainException()
public LangChainException(String message)
public LangChainException(String message, Throwable cause)
```

- `message`：描述异常的消息，可以为 `null`。
- `cause`：引起该异常的底层原因（如果存在），可以为 `null`。
- 省略的参数默认为 `null`。
