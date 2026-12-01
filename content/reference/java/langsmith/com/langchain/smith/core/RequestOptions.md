---
title: RequestOptions
kind: class
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions
status: translated
qualifiedName: com.langchain.smith.core.RequestOptions
descriptionZh: 设置单次 SDK 请求的响应校验和超时。未指定的选项由客户端默认值补齐。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/RequestOptions.kt#L3
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

设置单次 SDK 请求的响应校验和超时。未指定的选项由客户端默认值补齐。

响应校验和超时可以单独覆盖。本类不负责重试次数、标头或查询参数；这些选项由 [`ClientOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions) 配置。

## 签名

```java
public class RequestOptions
```

## 方法

### 公开方法

##### [`none`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/none) {#member-none-0}

`public static RequestOptions none();`

返回未覆盖响应校验或超时的默认请求选项。

##### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/builder) {#member-builder-1}

`public static Builder builder();`

返回用于构造该类型的可修改构建器。

##### [`applyDefaults`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/applyDefaults) {#member-applyDefaults-2}

`public RequestOptions applyDefaults(RequestOptions options);`

使用传入选项补齐当前没有设置的字段。两边都设置了超时时，逐项保留当前显式设置的时限。

### 构建器方法

##### [`responseValidation`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/responseValidation) {#member-responseValidation-3}

`public Builder responseValidation(boolean responseValidation);`

覆盖本次请求的响应结构校验设置。不指定时，沿用客户端配置。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/timeout) {#member-timeout-4}

`public Builder timeout(Timeout timeout);`

覆盖本次请求的超时设置。传入 `Timeout` 可以指定各阶段的时限；传入 `Duration` 仅设置整个调用的时限。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/timeout) {#member-timeout-5}

`public Builder timeout(Duration timeout);`

覆盖本次请求的超时设置。传入 `Timeout` 可以指定各阶段的时限；传入 `Duration` 仅设置整个调用的时限。

##### [`build`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/build) {#member-build-6}

`public RequestOptions build();`

构建单次请求的选项对象。没有显式设置的字段保持未指定。
