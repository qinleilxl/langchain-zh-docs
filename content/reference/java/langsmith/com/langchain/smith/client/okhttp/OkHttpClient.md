---
title: OkHttpClient
kind: class
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/OkHttpClient
status: translated
qualifiedName: com.langchain.smith.client.okhttp.OkHttpClient
descriptionZh: LangSmith Java SDK 对 OkHttp 的传输适配器，实现 SDK 自己的 HttpClient 接口。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/OkHttpClient.kt#L30
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

LangSmith Java SDK 对 OkHttp 的传输适配器，实现 SDK 自己的 `HttpClient` 接口。

公开的传输方法可同步或异步执行请求。下方也保留了上游索引中的内部请求和响应适配成员，这些成员并不是该类的可调用方法。

## 签名

```java
public final class OkHttpClient implements HttpClient
```

## 属性

##### `body` {#member-body-0}

`RequestBody body`

HTTP 传输内部使用的请求正文。

### 公开方法

##### `execute` {#member-execute-0}

`public HttpResponse execute(HttpRequest request, RequestOptions requestOptions);`

通过 OkHttp 同步执行 HTTP 请求，返回原始响应。I/O 错误会转换为 `LangChainIoException`。

##### `executeAsync` {#member-executeAsync-1}

`public CompletableFuture<HttpResponse> executeAsync(HttpRequest request, RequestOptions requestOptions);`

将请求交给 OkHttp 异步执行，返回最终可取得原始响应的 `CompletableFuture`。

### 传输适配器的内部成员

##### `onResponse` {#member-onResponse-2}

`public void onResponse(Call call, Response response);`

OkHttp 内部回调：将接收到的响应交给异步结果。

##### `onFailure` {#member-onFailure-3}

`public void onFailure(Call call, IOException e);`

OkHttp 内部回调：以 `LangChainIoException` 让异步结果异常完成。

### 公开方法

##### `close` {#member-close-4}

`public void close();`

关闭此 HTTP 传输使用的线程执行器和缓存，并清空连接池。

### 传输适配器的内部成员

##### `contentType` {#member-contentType-5}

`public MediaType contentType();`

内部请求正文适配器使用的媒体类型。

##### `contentLength` {#member-contentLength-6}

`public long contentLength();`

内部请求正文适配器报告的正文大小。

##### `isOneShot` {#member-isOneShot-7}

`public boolean isOneShot();`

表明内部请求正文是否只能写入一次。

##### `writeTo` {#member-writeTo-8}

`public void writeTo(BufferedSink sink);`

将请求正文写入 OkHttp 提供的输出端。

##### `statusCode` {#member-statusCode-9}

`public int statusCode();`

读取原始 HTTP 响应的状态码。

##### `headers` {#member-headers-10}

`public Headers headers();`

读取底层 HTTP 响应的标头。

##### `body` {#member-body-11}

`public InputStream body();`

返回原始响应正文的输入流。

##### `close` {#member-close-12}

`public void close();`

关闭底层 HTTP 响应的正文流。

### 公开方法

##### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/OkHttpClient/builder) {#member-builder-13}

`public static Builder builder();`

返回用于构造该类型的可修改构建器。

### 构建器方法

##### `timeout` {#member-timeout-14}

`public Builder timeout(Timeout timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### `timeout` {#member-timeout-15}

`public Builder timeout(Duration timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### `proxy` {#member-proxy-16}

`public Builder proxy(Proxy proxy);`

设置底层 HTTP 客户端使用的代理。

##### `sslSocketFactory` {#member-sslSocketFactory-17}

`public Builder sslSocketFactory(SSLSocketFactory sslSocketFactory);`

指定用于建立 HTTPS 连接的套接字工厂。

##### `trustManager` {#member-trustManager-18}

`public Builder trustManager(X509TrustManager trustManager);`

指定用于校验 HTTPS 连接信任链的信任管理器。

##### `hostnameVerifier` {#member-hostnameVerifier-19}

`public Builder hostnameVerifier(HostnameVerifier hostnameVerifier);`

指定用于核对响应证书是否适用于请求主机名的验证器。

##### `build` {#member-build-20}

`public OkHttpClient build();`

构建实例。随后修改构建器，不会改变已经返回的实例。
