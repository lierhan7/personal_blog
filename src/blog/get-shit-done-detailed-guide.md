---
title: "Get Shit Done 详细教程：从安装到完整工作流实战"
description: "基于 gsd-build/get-shit-done 官方仓库整理的一篇中文实战教程，覆盖安装、核心命令、完整 phase 工作流、常用配置与避坑建议。"
pubDate: 2026-04-05
tags: ["GSD", "Claude Code", "Copilot", "AI 编程", "工程化"]
---

如果你最近在关注 AI Coding 工作流，大概率已经看到过 [get-shit-done](https://github.com/gsd-build/get-shit-done) 这个项目。很多人第一次点进去，会觉得命令很多、概念不少，不知道该从哪里开始。

这篇文章换一个思路来讲：**先不讲太多抽象概念，先带你把 GSD 跑起来。** 你可以把它理解成一套让 AI 编程代理更稳定工作的流程系统。它不是让模型“想到哪写到哪”，而是把需求、计划、执行、验证拆成固定步骤，尽量避免上下文越来越乱、输出越来越飘。

如果你是第一次接触 GSD，先看这一句就够了：

> GSD 的目标不是“让 AI 多说一点”，而是“让 AI 更稳定地把事做完”。

> 系列导航
>
> 第 1 篇：Get Shit Done 详细教程：从安装到完整工作流实战（当前）
>
> 第 2 篇：[在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程](/blog/gsd-copilot-workflow-practice)
>
> 第 3 篇：[GSD 常用命令速查：核心命令、使用顺序与场景选择](/blog/gsd-command-cheatsheet)

## 先看结果：装好之后你会得到什么

当你真正开始使用 GSD 后，通常会得到这些东西：

- 一组可以直接调用的命令，比如 `/gsd-help`、`/gsd-plan-phase`、`/gsd-execute-phase`
- 一套落在项目里的 planning 文档
- 一个分阶段执行的开发流程，而不是一团聊天记录
- 更清晰的 git 提交历史

如果你以前的 AI 开发方式是“开一个会话，想到什么说什么”，那 GSD 最大的变化就是：**它会逼你把任务说清楚、切清楚、验清楚。**

## 这篇教程适合谁

这篇文章主要写给下面这几类人：

- 正在用 Claude Code、Copilot、Codex、Gemini CLI 等 AI 编程运行时的人
- 想从“随手对话式写代码”升级到“有流程地交付功能”的人
- 做个人项目、独立产品、内部工具，希望 AI 输出更稳的人

如果你只是偶尔改一两个函数，这篇文章里后半部分可能会比你现在需要的更重；但如果你经常让 AI 连续完成一整个 feature，这套方法会很有帮助。

## 5 分钟安装：先把命令装上

最简单的安装方式是：

```bash
npx get-shit-done-cc@latest
```

运行后，安装器会让你选择两项内容：

1. 安装到哪个运行时
2. 安装到全局还是当前项目

支持的运行时很多，包括 Claude Code、Copilot、Codex、Gemini CLI、Cursor、Windsurf、Cline 等。

如果你不想交互选择，也可以直接指定参数。

例如，把 GSD 安装到 Copilot 的当前项目目录：

```bash
npx get-shit-done-cc --copilot --local
```

安装到 Claude Code 的全局配置目录：

```bash
npx get-shit-done-cc --claude --global
```

如果你想一次给多个运行时装好：

```bash
npx get-shit-done-cc --all --global
```

> 截图位 1：安装器选择运行时的界面
>
> 截图目标：让读者一眼看懂安装时到底要选什么。
>
> 建议操作：运行 `npx get-shit-done-cc@latest`，在安装器出现运行时列表和安装位置选择时截图。如果安装器是分步界面，优先截“运行时选择 + global/local 选择”这一屏。
>
> 画面里尽量保留：当前命令、运行时列表、已选中的运行时、`global` 或 `local` 选项。
>
> alt 文案：GSD 安装器界面，正在选择运行时和安装位置。

### 什么是 global，什么是 local？

- `--global`：对你机器上的所有项目生效
- `--local`：只对当前仓库生效

如果你只是想先试试，建议优先选 `--local`。这样影响范围小，出了问题也容易清理。

## 第一步验证：确认命令真的能用

安装完成后，不要直接上来跑复杂流程，先验证命令有没有生效。

大多数运行时可以这样检查：

```text
/gsd-help
```

如果你用的是 Codex，通常是：

```text
$gsd-help
```

如果你用的是 Cline，它不是主要靠 slash command，而是通过 `.clinerules` 生效，所以要检查对应规则文件有没有生成。

### 看到什么，才算安装成功？

满足下面任意一种，基本就算装好了：

- 输入 `/gsd-help` 后出现命令说明
- 运行时能识别 GSD 相关命令
- 本地目录里出现对应技能或规则文件

> 截图位 2：`/gsd-help` 的输出
>
> 截图目标：证明命令已经安装成功，而且运行时能识别它。
>
> 建议操作：安装完成后，在对应运行时输入 `/gsd-help`，等帮助菜单完整展开后截图。尽量让画面里能看到命令分组和几条核心命令。
>
> 画面里尽量保留：`/gsd-help` 输入行、帮助标题、核心工作流命令、导航类命令。
>
> alt 文案：GSD 帮助菜单输出，显示核心命令和命令分组。

## Claude Code 用户的一个关键建议

如果你运行的是 Claude Code，官方推荐这样启动：

```bash
claude --dangerously-skip-permissions
```

原因很简单：GSD 会频繁读文件、写 planning 文档、执行 git 命令。如果你每一步都手动确认权限，工作流会被打断得很厉害。

如果你不想完全跳过权限，也至少要给常见命令放行，比如：

- `date`
- `ls`
- `cat`
- `git add`
- `git commit`
- `git diff`

## 10 分钟跑通第一个完整流程

这一段最重要。如果你第一次接触 GSD，不要先背所有命令，先跑通一次最小闭环。

### 场景 A：你手上是一个新项目

直接运行：

```text
/gsd-new-project
```

这个命令会带你完成四件事：

1. 问清楚你要做什么
2. 研究相关方案
3. 整理需求边界
4. 生出路线图

执行完之后，你通常会看到：

- `PROJECT.md`
- `REQUIREMENTS.md`
- `ROADMAP.md`
- `STATE.md`
- `.planning/research/`

这些文件不是装饰，它们就是后面所有 phase 的上下文基础。

> 截图位 3：`/gsd-new-project` 执行后的 planning 文件
>
> 截图目标：让读者知道跑完初始化后，项目里到底多了哪些文件。
>
> 建议操作：执行完 `/gsd-new-project` 后，打开项目根目录或 `.planning/` 目录，在文件树展开状态下截图。优先展示 `PROJECT.md`、`REQUIREMENTS.md`、`ROADMAP.md`、`STATE.md` 和 `.planning/research/`。
>
> 画面里尽量保留：编辑器侧边栏、项目根目录、planning 相关文件名。
>
> alt 文案：执行 GSD 新项目初始化后生成的 planning 文件结构。

### 场景 B：你手上已经有现成代码库

这种情况不要急着跑 `/gsd-new-project`，更稳的顺序是先让 GSD 理解现有仓库：

```text
/gsd-map-codebase
```

这一步的作用是让系统知道：

- 你的项目用什么技术栈
- 当前目录结构是什么
- 代码风格和惯例是什么
- 可能有哪些技术风险

做完这一步，再进入新功能规划，系统给出的结果通常会更贴近你的真实代码库。

## 新手最该记住的 4 个命令

如果你现在只想先会用，不想一次记住所有命令，记住下面 4 个就够了：

```text
/gsd-help
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
```

再加一个人工验收命令：

```text
/gsd-verify-work 1
```

这 5 个命令，已经够你跑完第一轮最常见的 phase 工作流。

## 最核心的工作流：Discuss -> Plan -> Execute -> Verify

你可以把这 4 步理解成 GSD 的主干。

### 第 1 步：Discuss

```text
/gsd-discuss-phase 1
```

这一步的核心作用不是“闲聊”，而是把灰色决策问清楚。

举个例子，如果路线图里只写了“实现后台管理页面”，其实还有很多没说清楚的地方：

- 页面是表格优先还是卡片优先
- 交互偏快操作还是偏新手友好
- 错误提示要简短还是详细
- 是否要先做最小闭环

`/gsd-discuss-phase` 就是在补这些缺口。它会根据任务类型提问，把你的偏好整理成后续可用的上下文文件。

简单理解：**这一步是在避免 AI 自己脑补。**

> 截图位 4：Discuss 阶段的提问界面
>
> 截图目标：让读者理解 Discuss 阶段不是闲聊，而是在补关键决策。
>
> 建议操作：运行 `/gsd-discuss-phase 1`，等系统开始问具体实现偏好时截图。最好选一条能体现“决策问题”的提问，比如布局、交互、错误处理、输出格式之类。
>
> 画面里尽量保留：phase 编号、系统问题、你的回答或可选项。
>
> alt 文案：GSD 在 Discuss Phase 中询问实现偏好的界面。

### 第 2 步：Plan

```text
/gsd-plan-phase 1
```

这一步不是普通的 TODO 列表，而是会把一个 phase 拆成更容易执行的原子计划。

你可以把它理解成：

- 先研究怎么做
- 再拆成几个具体计划
- 最后检查这些计划是否真的覆盖目标

为什么这一步重要？因为 AI 最怕任务又大又糊。切得越清楚，执行越稳。

### 第 3 步：Execute

```text
/gsd-execute-phase 1
```

当计划已经清楚后，这一步就是真正开始干活。GSD 会根据依赖关系，把计划分成不同 wave 去执行。

你可以把 wave 粗略理解成：

- 能同时做的任务，一起做
- 必须等前面完成的任务，放后面做

这和简单地“让 AI 一口气做完整个需求”最大的区别在于，它是在按依赖顺序推进，不是在碰运气。

执行后你通常会得到：

- 代码修改
- planning 总结文件
- 更清晰的 git 提交记录

> 截图位 5：Execute 阶段完成后的 summary 或 git log
>
> 截图目标：让读者看到 Execute 阶段不是黑箱，它会产出结果和提交记录。
>
> 建议操作：执行 `/gsd-execute-phase 1` 完成后，优先截图 phase 完成提示或对应 `SUMMARY.md`；如果终端里正好有清晰的提交记录，也可以补一张 `git log --oneline` 的图。
>
> 画面里尽量保留：phase 完成提示、summary 文件名、原子提交记录或 commit message。
>
> alt 文案：GSD 执行阶段完成后的摘要和原子提交记录。

### 第 4 步：Verify

```text
/gsd-verify-work 1
```

这一步特别重要，因为“代码写出来了”和“功能真的对了”是两回事。

GSD 会把当前 phase 理论上应该完成的事情拆成更明确的验收项，然后让你逐个确认。这样你不会只凭感觉判断，而是按结果验收。

如果发现问题，后续还可以继续回到执行流程，而不是自己手动从头排查。

> 截图位 6：Verify 阶段的验收问题
>
> 截图目标：让读者理解 Verify 阶段是在做人类验收，不是重复跑一遍命令。
>
> 建议操作：运行 `/gsd-verify-work 1`，等系统抛出第一条明确的验收问题时截图。最好截到一条完整问题和你可选的反馈方式，比如 yes/no 或描述问题。
>
> 画面里尽量保留：当前 phase、验收问题、反馈选项、后续修复提示或下一步说明。
>
> alt 文案：GSD Verify Work 阶段显示用户验收问题和反馈选项。

## 如果你只想最快体验一次，建议这样做

第一次上手时，我更建议走下面这条最短路径：

1. 选一个小仓库或测试项目
2. 安装 GSD 到 local
3. 跑 `/gsd-help`
4. 跑 `/gsd-quick`
5. 再试一次完整的 `/gsd-discuss-phase 1 -> /gsd-plan-phase 1 -> /gsd-execute-phase 1`

这样做的好处是你可以先熟悉产物目录和命令节奏，而不是一上来就把主项目扔进去。

## GSD 的核心目录产物

当你开始频繁使用 GSD 后，最值得你关注的是它生成的这些文件：

- `PROJECT.md`：项目愿景和目标
- `REQUIREMENTS.md`：范围定义，哪些是当前版本，哪些留到以后
- `ROADMAP.md`：阶段路线图
- `STATE.md`：当前状态、关键决策、阻塞信息
- `.planning/research/`：研究产物
- `PLAN.md`：某个原子任务的执行计划
- `SUMMARY.md`：执行总结
- `UAT.md`：人工验收记录

你可以把它们看成 GSD 的“外部记忆”。这些文件存在，意味着你下次回到项目时，不需要全靠聊天记录恢复上下文。

## 一个完整示例

假设你想做一个面向独立开发者的 SaaS 产品，大致流程会像这样：

```text
/gsd-new-project
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
/gsd-verify-work 1
/gsd-discuss-phase 2
/gsd-plan-phase 2
/gsd-execute-phase 2
/gsd-verify-work 2
/gsd-ship 2
/gsd-complete-milestone
```

如果你不想手工判断当前该执行哪一步，也可以直接让 GSD 自动判断：

```text
/gsd-next
```

它会根据当前 planning 状态和里程碑进度，尝试进入下一个合理步骤。

## Quick Mode 适合什么场景？

如果你的任务不值得跑完整 phase 流程，可以用：

```text
/gsd-quick
```

这个模式适合：

- 改一个局部功能
- 补一个小工具
- 做一次中等规模重构
- 修一个带上下文的 bug

它仍然保留 GSD 的一些核心保证，比如状态跟踪和原子化交付，但会跳过部分重流程。

常见组合方式有：

```text
/gsd-quick --discuss --research --validate
```

你可以把它理解成“轻量版 GSD”，适合日常零碎开发任务。

## 常用命令速览

下面这些命令最值得优先记住：

```text
/gsd-help
/gsd-new-project
/gsd-map-codebase
/gsd-discuss-phase 1
/gsd-plan-phase 1
/gsd-execute-phase 1
/gsd-verify-work 1
/gsd-next
/gsd-quick
/gsd-settings
/gsd-update
```

如果你经常做多分支并行推进，还可以关注：

- `/gsd-workstreams`
- `/gsd-new-workspace`
- `/gsd-pr-branch`
- `/gsd-review`

如果你已经开始把 GSD 用在正式项目里，后面这些命令也很实用：

- `/gsd-audit-milestone`
- `/gsd-complete-milestone`
- `/gsd-new-milestone`
- `/gsd-forensics`

## 配置里最值得关注的几项

GSD 的项目级配置会落在 `.planning/config.json`。如果你不想直接改文件，通常可以通过：

```text
/gsd-settings
```

几个最值得关注的配置项如下。

### 1. 模型档位

GSD 提供了几种模型配置策略：

- `quality`
- `balanced`
- `budget`
- `inherit`

如果你更重质量，可以选 `quality`；如果你想在成本和质量之间折中，通常用默认的 `balanced` 就够了。

快速切换命令是：

```text
/gsd-set-profile budget
```

### 2. 是否启用研究和验证

这两个开关很关键：

- `workflow.research`
- `workflow.verifier`

如果你在做不熟悉的领域，建议保留研究；如果你做的是非常明确的小型改动，可以在个别命令上跳过它，换取速度。

### 3. discuss 模式

`workflow.discuss_mode` 支持两种思路：

- `discuss`：以问答为主
- `assumptions`：先基于代码库做假设分析

如果你是 brownfield 项目，`assumptions` 很值得试，因为它会显著减少低价值来回沟通。

### 4. git 分支策略

GSD 支持：

- `none`
- `phase`
- `milestone`

默认是 `none`，也就是直接在当前分支提交。对个人项目，这已经够用了；对多人协作或严格评审流程，可以考虑 phase 或 milestone 级分支策略。

## 为什么很多人觉得它“比直接对话更稳”？

我认为原因主要有四个。

### 1. 它显式管理上下文

普通对话式 AI 编程，问题在于所有决策、修改和中间状态都混在一个会话里。GSD 则把项目愿景、路线图、phase 计划、执行结果拆到不同文件和不同阶段里。

### 2. 它把计划粒度做小了

大任务不稳定，小任务更稳定。GSD 的 phase 和 plan 设计，本质上是在做“上下文预算管理”。

### 3. 它强制加入验证环节

不是“生成完就结束”，而是生成后继续校验是否真正满足目标。

### 4. 它让 git 历史更有意义

原子提交不是仪式，而是为了在失败时能更容易定位问题，也方便未来 AI 再次读取历史时获得更清晰的上下文。

## 实战中的几个避坑建议

### 不要把 roadmap 写得过粗

如果每个 phase 都像“完成后台系统”这种粒度，后续 discuss 和 plan 会承受不必要的歧义。更好的方式是把 phase 控制在“一个相对完整但边界明确的交付目标”。

### 不要跳过 verify

如果你只关注“代码生成出来了”，很容易掉进虚假完成的陷阱。真正要看的，是这个 phase 的用户可感知能力是否真的成立。

### Brownfield 项目先 map codebase

已有仓库如果不先分析，AI 非常容易以为自己面对的是一个全新项目，然后给出和现有代码风格脱节的方案。

### 权限和环境问题要尽早解决

如果 slash command 没生效，先不要怀疑 workflow 本身，先检查：

- 运行时是否重启过
- 安装目录是否正确
- 帮助命令是否可见
- 对应技能文件或规则文件是否真的安装成功

如果你在容器环境中使用，还要注意配置目录路径问题。官方给出的思路是通过环境变量显式指定配置目录，避免 `~` 路径展开异常。

## 安全方面需要注意什么？

GSD 官方已经在工具层做了一些保护，比如路径校验、提示词注入检测、shell 参数校验等。但你仍然要注意一点：**它会读取项目文件做规划和分析**。

因此，涉及敏感信息的文件，最好在运行时权限配置里加入 deny 规则，例如：

- `.env`
- 私钥文件
- secrets 目录
- 凭证相关文件

这个习惯非常重要，因为在 AI 工作流里，敏感文件泄露往往不是“故意上传”，而是“分析代码库时被顺手读到”。

## 我建议的上手顺序

如果你是第一次用 GSD，可以按这个节奏来：

1. 先在一个小项目里本地安装。
2. 跑 `/gsd-help` 和 `/gsd-settings`，确认命令正常。
3. 用 `/gsd-quick` 做一个低风险任务，熟悉产物目录。
4. 再挑一个明确的新功能，完整跑一遍 discuss -> plan -> execute -> verify。
5. 最后再把它引入你的主项目或长期仓库。

这个路径比一上来就把整个产品丢给 GSD 更稳，因为你会先理解它的节奏和边界。

## 总结

如果把 AI 编程理解成“让模型替你一次性生成代码”，那么 GSD 看起来会有点重；但如果你把 AI 编程理解成“让代理在一套工程化流程里持续交付”，那 GSD 其实是在补最关键的一层基础设施。

它最有价值的地方，不是某个单独命令，而是把需求理解、规划拆解、并行执行、人工验收和状态沉淀串成了一个闭环。对于长期项目来说，这个闭环比“再换一个更强模型”往往更重要。

如果你已经在用 Claude Code、Copilot、Codex 或 Gemini CLI，并且开始碰到上下文漂移、任务失控、产物不可追踪这些问题，那么 GSD 很值得认真试一轮。

## 系列导航

- 下一篇：[在 Copilot 里完整跑一遍 GSD：从安装到交付的实战流程](/blog/gsd-copilot-workflow-practice)
- 第三篇：[GSD 常用命令速查：核心命令、使用顺序与场景选择](/blog/gsd-command-cheatsheet)

## 参考链接

- [GSD 官方仓库](https://github.com/gsd-build/get-shit-done)
- [npm 包 get-shit-done-cc](https://www.npmjs.com/package/get-shit-done-cc)
- [GSD User Guide](https://github.com/gsd-build/get-shit-done/blob/main/docs/USER-GUIDE.md)