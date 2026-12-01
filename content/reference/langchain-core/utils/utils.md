---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/utils"
title: "utils"
qualifiedName: "langchain_core.utils.utils"
descriptionZh: "通用实用函数，涵盖参数校验、包版本检查、环境变量、字段名和标识符等。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

通用实用函数，涵盖参数校验、包版本检查、环境变量、字段名和标识符等。

## 属性 {#properties}

- <span id="member-LC_AUTO_PREFIX-0"></span>[`LC_AUTO_PREFIX`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_AUTO_PREFIX)：LangChain 自动生成的消息和内容块标识符的前缀。
- <span id="member-LC_ID_PREFIX-1"></span>[`LC_ID_PREFIX`](https://reference.langchain.com/python/langchain-core/utils/utils/LC_ID_PREFIX)：追踪和回调系统使用的运行标识符前缀。

## 函数 {#functions}

- <span id="member-is_pydantic_v1_subclass-0"></span>[`is_pydantic_v1_subclass`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v1_subclass)：判断类是否继承自 Pydantic v1 兼容模型的基类。
- <span id="member-xor_args-1"></span>[`xor_args`](https://reference.langchain.com/python/langchain-core/utils/utils/xor_args)：验证每组互斥关键字参数中恰好有一个参数不为 None。
- <span id="member-raise_for_status_with_text-2"></span>[`raise_for_status_with_text`](https://reference.langchain.com/python/langchain-core/utils/utils/raise_for_status_with_text)：检查 HTTP 响应状态，并在异常中保留响应正文。
- <span id="member-mock_now-3"></span>[`mock_now`](https://reference.langchain.com/python/langchain-core/utils/utils/mock_now)：在单元测试中将 `datetime.datetime.now()` 临时替换为固定时间。
- <span id="member-guard_import-4"></span>[`guard_import`](https://reference.langchain.com/python/langchain-core/utils/utils/guard_import)：动态导入 Python 模块；导入失败时提供软件包安装提示。
- <span id="member-check_package_version-5"></span>[`check_package_version`](https://reference.langchain.com/python/langchain-core/utils/utils/check_package_version)：检查已安装的软件包版本是否满足给定的上下限。
- <span id="member-get_pydantic_field_names-6"></span>[`get_pydantic_field_names`](https://reference.langchain.com/python/langchain-core/utils/utils/get_pydantic_field_names)：获取 Pydantic 模型类的字段名及字段别名。
- <span id="member-build_extra_kwargs-7"></span>[`build_extra_kwargs`](https://reference.langchain.com/python/langchain-core/utils/utils/build_extra_kwargs)：将额外模型参数归集到同一个关键字参数字典中。
- <span id="member-convert_to_secret_str-8"></span>[`convert_to_secret_str`](https://reference.langchain.com/python/langchain-core/utils/utils/convert_to_secret_str)：将字符串包装为 Pydantic 的秘密字符串，或保留传入的 SecretStr。
- <span id="member-from_env-9"></span>[`from_env`](https://reference.langchain.com/python/langchain-core/utils/utils/from_env)：创建调用时才读取环境变量的工厂函数。
- <span id="member-secret_from_env-10"></span>[`secret_from_env`](https://reference.langchain.com/python/langchain-core/utils/utils/secret_from_env)：创建读取环境变量并包装为 SecretStr 的工厂函数。
- <span id="member-ensure_id-11"></span>[`ensure_id`](https://reference.langchain.com/python/langchain-core/utils/utils/ensure_id)：如果标识符缺失或为空字符串，则生成新的 LangChain 标识符。
