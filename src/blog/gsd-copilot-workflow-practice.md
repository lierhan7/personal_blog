---
title: "在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程"
description: "一篇面向 GitHub Copilot 用户的 GSD 实战教程，覆盖安装、命令验证、phase 工作流、常见问题与推荐用法。"
pubDate: 2026-04-05
tags: ["GSD", "Copilot", "GitHub Copilot", "AI 编程", "工作流"]
---

如果你已经在 VS Code 里使用 GitHub Copilot，并且开始把它当成一个真正的开发代理来协作，你很快就会碰到一个问题：**任务一长，聊天记录一多，执行质量就开始漂。**

这正是 GSD 想解决的问题。

上一篇文章 [Get Shit Done 详细教程：从安装到完整工作流实战](/blog/get-shit-done-detailed-guide) 详细讲了 GSD 是什么、为什么值得用。这篇不再重复概念，而是专门回答一个更实际的问题：**如果我平时主要用的是 Copilot，怎么把 GSD 真正跑起来？**

> 系列导航
>
> 第 1 篇：[Get Shit Done 详细教程：从安装到完整工作流实战](/blog/get-shit-done-detailed-guide)
>
> 第 2 篇：在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程（当前）
>
> 第 3 篇：[GSD 常用命令速查：核心命令、使用顺序与场景选择](/blog/gsd-command-cheatsheet)

这篇文章会按一条最实用的路线来讲：

1. 在 Copilot 环境里安装 GSD
2. 验证命令是否生效
3. 跑通一次最小工作流
4. 理解 phase 模式怎么用
5. 避免第一次上手时最常见的坑

## 先说结论：Copilot 用户为什么值得用 GSD？

如果你现在的工作方式大概是这样：

- 在 Copilot Chat 里描述需求
- 让代理自己找文件、改代码、跑命令
- 出问题后再靠几轮对话补救

那么你应该已经感受过这些情况：

- 需求说得不够细，代理自己脑补了实现方式
- 改了代码，但没有真正对照目标验收
- 会话拉长后，代理开始忘记前面定过的约束
- 改动做出来了，但很难总结“这次到底完成了什么”

GSD 的价值就在这里。它不是替换 Copilot，而是给 Copilot 增加一层更稳定的工作流：

- 先把任务讲清楚
- 再拆成可执行计划
- 再执行
- 最后做人工验收

也就是说，Copilot 还是干活的那个代理，但 GSD 负责把活安排明白。

## 第一步：在 Copilot 环境里安装 GSD

最简单的安装方式是：

```bash
npx get-shit-done-cc@latest
```

如果你不想走交互式安装，可以直接指定 Copilot：

```bash
npx get-shit-done-cc --copilot --local
```

或者安装到当前用户的全局目录：

```bash
npx get-shit-done-cc --copilot --global
```

这里两种方式的区别很简单：

- `--local`：只对当前项目生效
- `--global`：对你所有项目生效

如果你是第一次尝试，我建议优先用 `--local`。原因很现实：范围更小，试错成本更低，后续卸载或重装也更干净。

### Copilot 安装后，文件一般会放在哪里？

按照官方 README 的说明，Copilot 的安装位置通常是：

- 全局：`~/.github/`
- 本地：`./.github/`

你不一定需要手动去翻这个目录，但知道它在哪里有助于排查“命令为什么没生效”。

> 截图建议 1
>
> 可以截一张安装完成后的终端界面，最好包含 `--copilot --local` 命令和安装成功提示。

## 第二步：验证 GSD 在 Copilot 里是否真的可用

装完之后，不要直接上来跑复杂任务。先做一件最重要的小事：验证命令是否已生效。

你可以先试：

```text
/gsd-help
```

如果 Copilot 环境已经识别到 GSD，这个命令应该会展示帮助菜单或命令说明。

### 什么样才算验证成功？

满足下面任意一条，基本就算成功：

- `/gsd-help` 可以正常响应
- 帮助里能看到 `new-project`、`plan-phase`、`execute-phase` 等命令
- 本地 `.github/` 目录下出现 GSD 相关文件

### 如果命令没生效，先检查这几件事

不要急着怀疑项目本身，先按顺序排查：

1. Copilot 所在运行时是否已经重载或重启
2. 你是不是装到了错误位置，比如本想装 local 却装成了 global
3. 当前仓库下是否真的存在 `.github/` 相关安装内容
4. 是否需要重新执行一次安装命令

> 截图建议 2
>
> 可以截一张 `/gsd-help` 成功显示命令列表的界面，证明 Copilot 已经识别 GSD。

## 第三步：第一次不要上来就做大需求

很多人第一次使用 GSD，最容易犯的错误就是一上来直接丢一个很大的任务，比如：

- 做一个后台系统
- 重构整个认证模块
- 接入完整支付流程

这不是 GSD 做不到，而是你第一次上手时，应该先熟悉它的节奏。

更稳的方式是先选一个边界清晰的小任务，比如：

- 给设置页加一个开关
- 补一个文章标签页
- 修一个明确可复现的 bug
- 新增一个小型管理页面

第一次的目标不是“做多大”，而是“把流程跑通”。

## 第四步：最快跑通一次工作流的方法

如果你只想先体验一次，我建议你在 Copilot 里按这个顺序来。

### 路线 A：先用 Quick 模式热身

```text
/gsd-quick
```

运行后，直接输入一个很小的任务，例如：

```text
为文章列表增加标签筛选入口
```

Quick 模式适合你第一次体验 GSD 的“工作方式”，因为它比完整 phase 流程更轻，但仍然保留了关键的结构化产物。

如果你希望质量再高一些，可以加上这些参数：

```text
/gsd-quick --discuss --research --validate
```

这意味着：

- 先补充问题和偏好
- 再做一些实现研究
- 执行前后都增加校验

### 路线 B：直接跑完整的 phase 流程

如果你已经能接受稍微重一点的流程，建议直接跑一次标准闭环：

```text
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
/gsd-verify-work 1
```

这 4 步，就是 GSD 最核心的主流程。

## Copilot 场景下，4 个阶段分别在做什么？

### 1. Discuss Phase：先把任务讲明白

```text
/gsd-discuss-phase 1
```

这一阶段的目标不是生成代码，而是把隐含决策问出来。

例如你说：“我要做一个文章后台。”

这句话里其实藏着很多没说的决定：

- 后台是偏表格还是偏卡片
- 是否支持批量操作
- 错误提示详细到什么程度
- 是先做最小闭环还是直接铺完整功能

如果没有这一层，Copilot 很容易按自己的默认理解去实现。Discuss 的价值，就是减少这种“它以为你懂了，但其实没懂”的情况。

### 2. Plan Phase：把大任务切成能稳定执行的小块

```text
/gsd-plan-phase 1
```

这一阶段会做三件事：

1. 看看这个 phase 应该怎么做
2. 把它拆成几个可执行计划
3. 检查这些计划是否真的覆盖目标

对 Copilot 用户来说，这一步尤其重要。因为没有计划时，代理很容易在一个长会话里边想边改，最后改动范围失控。Plan 的作用就是提前收窄边界。

### 3. Execute Phase：开始真正交付代码

```text
/gsd-execute-phase 1
```

这一阶段才是正式干活。GSD 会根据计划依赖，把任务分波次执行。

简单理解就是：

- 能并行做的计划一起做
- 有依赖关系的计划按顺序做

这和单纯让 Copilot“继续做下去”的差别在于，它不是无边界地续写，而是在一个更明确的执行结构里推进。

执行完成后，你通常会得到这些东西：

- 代码改动
- summary 文档
- 更清楚的 git 提交历史

### 4. Verify Work：让人来做最后确认

```text
/gsd-verify-work 1
```

这一步非常关键，因为自动修改成功不等于用户体验正确。

Verify 阶段的价值在于，它会把“你现在应该能做什么”拆成一个个可验证的问题。你不是模糊地觉得“好像能用了”，而是按结果去确认：

- 这个按钮是不是出现了
- 这个页面是不是能正常跳转
- 这个 API 的行为是不是符合预期
- 这个边界条件是不是也工作正常

对于 Copilot 用户来说，这一步能显著减少“代码已经改完，但真实功能没闭环”的问题。

> 截图建议 3
>
> 可以分别截一张 Discuss、Execute、Verify 的界面，三张图就足够把整套流程讲清楚。

## 一个适合 Copilot 用户的实际示例

假设你在维护一个 Astro 博客，想新增“标签页入口和标签筛选体验优化”，那么可以这样做：

### 第一步：Discuss

```text
/gsd-discuss-phase 1
```

你在这个阶段明确：

- 标签入口放在首页还是博客页
- 是否显示标签数量
- 风格是尽量轻量还是强调可视化
- 移动端是否要保留相同交互

### 第二步：Plan

```text
/gsd-plan-phase 1
```

这一步可能会把任务拆成类似几块：

- 调整标签入口 UI
- 补充筛选逻辑或页面结构
- 增加必要验证

### 第三步：Execute

```text
/gsd-execute-phase 1
```

这时代理开始真正改代码、组织提交、输出总结。

### 第四步：Verify

```text
/gsd-verify-work 1
```

最后你自己确认：

- 首页标签入口是否显示正确
- 标签跳转是否正确
- 移动端排版是否正常
- 没有标签的场景是否也能处理

这就是一个非常典型的 Copilot + GSD 协作闭环。

## Copilot 用户最值得记住的命令

如果你只想先记住最常用的一组，记下面这些就够了：

```text
/gsd-help
/gsd-quick
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
/gsd-verify-work 1
/gsd-next
/gsd-settings
```

其中最容易高频使用的，通常是：

- `/gsd-quick`
- `/gsd-plan-phase 1`
- `/gsd-execute-phase 1`
- `/gsd-next`

`/gsd-next` 很适合你不想自己判断当前该做哪一步的时候使用，它会尝试根据当前状态自动推进下一个步骤。

## `.planning/` 目录为什么值得你认真看

很多人把 GSD 当成“多了一堆命令”，但它真正有价值的地方，往往在 `.planning/` 和相关文档里。

常见的关键文件有：

- `PROJECT.md`
- `REQUIREMENTS.md`
- `ROADMAP.md`
- `STATE.md`
- `PLAN.md`
- `SUMMARY.md`
- `UAT.md`

它们的意义是：**把 Copilot 在聊天窗口里的临时理解，转成仓库内可复用的结构化上下文。**

这件事对长期项目特别重要，因为你的项目不能只存在于一段会话记忆里。

## Copilot 场景下最常见的 5 个坑

### 1. 一开始就给太大的任务

第一次用 GSD 时，先让自己熟悉流程，不要直接拿它去做最大最重的需求。

### 2. 跳过 Discuss

很多人觉得“我已经说得够清楚了”，于是想直接 plan 或 execute。但真实情况通常是，你心里清楚，不代表代理拿到的是完整约束。

### 3. 跳过 Verify

如果没有 Verify，你只能知道“代理做过修改”，却不一定知道“功能已经成立”。

### 4. 不看 planning 产物

GSD 的很多价值都落在 planning 文件里。如果你只看最终代码，等于只用了它一半能力。

### 5. 命令没生效就反复试复杂任务

一旦发现 `/gsd-help` 都不稳定，就先停下来检查安装和运行时重载，不要继续往后叠复杂输入。

## 我建议 Copilot 用户怎么开始

如果你今天就想开始试，我建议按这个顺序：

1. 在一个测试仓库里执行 `npx get-shit-done-cc --copilot --local`
2. 在 Copilot 里验证 `/gsd-help`
3. 先跑一次 `/gsd-quick`
4. 再挑一个小功能跑完整的 discuss -> plan -> execute -> verify
5. 跑顺后，再把它引入你的主项目

这个顺序的好处是非常务实：你先建立对流程的感觉，再把它迁移到高价值项目里。

## 总结

Copilot 本身已经能帮你读代码、改代码、运行命令，但当任务变大时，光靠自由对话很容易失控。GSD 的作用，不是替代 Copilot，而是给它补上一层更稳的工作流约束。

如果你把它用对了，体验通常会从：

- “让代理试试看”

变成：

- “让代理按流程把这件事交付出来”

这两者的差别，决定了 AI 编程是在帮你做 demo，还是在帮你长期推进项目。

## 系列导航

- 上一篇：[Get Shit Done 详细教程：从安装到完整工作流实战](/blog/get-shit-done-detailed-guide)
- 下一篇：[GSD 常用命令速查：核心命令、使用顺序与场景选择](/blog/gsd-command-cheatsheet)

## 参考链接

- [GSD 官方仓库](https://github.com/gsd-build/get-shit-done)
- [get-shit-done-cc npm 页面](https://www.npmjs.com/package/get-shit-done-cc)
- [GSD User Guide](https://github.com/gsd-build/get-shit-done/blob/main/docs/USER-GUIDE.md)