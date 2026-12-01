---
title: LangChainIoException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainIoException
status: translated
qualifiedName: com.langchain.smith.errors.LangChainIoException
descriptionZh: 表示 SDK 发生了输入或输出错误。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/LangChainIoException.kt#L1
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

当 SDK 发生输入或输出错误时使用，继承 [`LangChainException`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainException)。

## 签名

```java
public class LangChainIoException
```

## 构造函数

```java
public LangChainIoException()
public LangChainIoException(String message)
public LangChainIoException(String message, Throwable cause)
```

- `message`：描述异常的消息，可以为 `null`。
- `cause`：引起该异常的底层原因（如果存在），可以为 `null`。
- 省略的参数默认为 `null`。
