---
title: Industrial Survival 0.1.2-alpha｜全模组游玩指南
description: 模组介绍
order: 100
tags:
  - Minecraft
  - Forge
updated: '2026-12-24'
publication: published
---

# Industrial Survival 0.1.2-alpha｜全模组游玩指南

适用：Minecraft Java 1.19.2 · Forge 43.5.0 · 客户端 83 个模组 / 服务端 70 个模组 · 2026-12-24 正式整合版。

这是给你和联机朋友的实战手册，而不是安装教程。本指南根据正式发布 ZIP 的 manifest、本机安装的 83 个 JAR、整合包的任务及配置编写。每个模组均有独立条目；基础辅助模组先学，科技内容按推荐发展顺序展开，其余生活、魔法、探险及后台依赖另列。推荐顺序不等于强制解锁顺序。实际配方、产量、界面与设置以本版本的 JEI、游戏内手册和服务器规则为准；不照搬 1.12.2 或 1.20+ 教程。不保证所有组合都已实际测试。

## 01｜从空手到工业文明：路线总览

| 阶段 | 优先发展 | 完成标志 |
|---|---|---|
| 开荒 | JEI、Jade、连锁挖矿、地图、背包 | 床、食物、铁镐、营地坐标 |
| 工匠时代 | 农夫乐事、储物抽屉、匠魂 | 稳定食物、材料分类、可修理工具 |
| 水力工坊 | 机械动力 | 水轮、辊压机、磨石、搅拌、传送 |
| 机械化农业与交通 | Slice & Dice、Steam ’n’ Rails、附魔工业 | 自动食物生产、仓库铁路、经验利用 |
| 电气化 | Crafts & Additions 或 New Age、沉浸工程、热力、IC2 Classic | 稳定 FE 网络、独立 EU 车间 |
| 化工与自动化 | 通用机械 | 钢、控制电路、处理工厂、输送与气体 |
| 数字时代 | AE2、CC:Tweaked、Advanced Peripherals | ME 仓库、自动合成、监控 |
| 太空时代 | Ad Astra | 供氧、燃料、一级火箭、月球基地 |
| 平行发展 | 植物魔法、新生魔艺、殖民地、凡家物语、暮色森林等 | 各自阶段目标，随队伍兴趣推进 |

### 整合包任务书：你实际拥有的四章

点击背包左上角的任务书按钮进入 FTB Quests。任务书不是所有模组的完整科技树，而是四条协作主线。

- **水车工坊**：河边安家 → 安山合金 → 水轮 → 辊压机 → 铁板 → 工坊交接班。
- **农场与铁路**：试验田 → 食堂 → 转动的麦田 → 第一批货物 → 仓库铁路 → 晚饭专列。
- **电力与数字仓库**：供电制式 → 控制电路 → 车间电脑 → 逻辑处理器 → 终端 → 仓库验收。
- **小镇与远征**：约定会合点 → 工匠出发 → 花园魔力 → 暮色初战 → 发射场 → 月球合影。

任务中的物品检测与手动勾选按界面说明操作。朋友可以组队共享任务进度（受队伍设定影响）；各阶段不必由同一人完成。

### 第一小时操作速查

以下来自你本机当前 options.txt，朋友导入正式 ZIP 后如有按键差异，可在“选项 → 控制 → 按键绑定”搜索模组名。

| 操作 | 当前快捷键 |
|---|---|
| 打开背包 | E |
| JEI 查看配方 / 用途 / 收藏 | R / U / A（悬停物品） |
| JEI 显示开关 | Ctrl+O |
| 机械动力思索 (Ponder) | 悬停物品，长按 W |
| 连锁挖矿 | 按住 ESC 下方的反引号键（`），挖掘；同时按 Shift+滚轮选形状 |
| JourneyMap 全屏地图 / 添加标记 | J / Ctrl+B |
| FTB Chunks 领地地图 | M |
| 背包 | B（需要拥有可访问的背包） |
| Curios 饰品 | G |
| 新生魔艺法术编辑 | C |
| IC2 设备模式 | Shift+M（适用设备） |
| Jade 查看详细信息 | 左 Shift；配置小键盘 0 |
| IPN 物品整理 | 背包中的灰色整理按钮；快捷键以 IPN 配置页为准 |

注意：部分按键只在特定界面生效，U 也可能在世界界面触发 MCA 外观功能。不要把地图、背包或整理热键当作全局无冲突；通过 Controlling 检查当前绑定。

### 第一次进入服务器要做的事

1. 砍树，做工作台、石器、火把和床；先有食物再大量连锁挖掘。任务书记录营地位置。
2. 挖铁、铜、煤、红石、安山岩、锌、锡、铅、镍、锇等（实际生成和分布看 JEI/JER）。不要把不同金属只凭外观看成同一种。
3. 在河边建临时工坊，留出水车、农田、仓库空间；禁止把机器、殖民地和铁路挤在一间房。
4. 公共物资进抽屉或标记的箱子；每个人自带背包。分工前先确定 FTB Teams 及 Chunks 的权限。
5. 不用每个科技模组都开一遍产线：先做出一条稳定供电和加工线，再根据需求切换。

## 02｜基础体验与生存辅助（先掌握）

### 01. JEI｜物品与配方查询

- 固定文件：`jei-1.19.2-forge-11.8.1.1034.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/jei/files/5846858)

**用途：** 你的整合包百科和配方入口，遇到陌生道具首先查它，而不是猜配方。
**上手：** 按 E 打开背包，右侧搜索名称或使用 `@create`、`@thermal`、`@mekanism`、`@ic2` 等筛选模组。悬停按 R 查看制作方式、U 查看用途、A 加收藏。点配方中的输入继续追溯，机器加工类别也在这里；有条件时用配方转移按钮将现有材料放入合成格。
**练习：** 搜安山合金、机器框架和逻辑处理器，分别查它们的原料和下一步用途。若同一材料出现多个版本，先看实际配方标签和整合包统一规则。
**注意：** JEI 显示配方，不代表你可以凭空取物；正常生存不要打开作弊模式。配方冲突由 Polymorph 协助处理。

### 02. Just Enough Characters｜拼音搜索

- 固定文件：`jecharacters-1.19.2-forge-4.5.13.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/just-enough-characters/files/5782908)

**用途：** 让中文环境搜索更加方便，配合 JEI。
**上手：** 先用完整中文搜索“机械辊压机”或实际翻译名，再试拼音、首字母查询；不同名称或语言包适配效果可能不同。找不到时改用英文或 `@modid` 筛选。
**练习：** 搜“矿石”、铁板和安山合金，辨认不同模组提供的材料。无需制作物品，客户端自动生效。

### 03. JER｜矿物生成与掉落信息

- 固定文件：`JustEnoughResources-1.19.2-1.2.3.243.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/just-enough-resources-jer/files/4862430)

**用途：** 为 JEI 增加矿石分布、部分生物掉落等资料。
**上手：** 在 JEI 找到想要的矿物，查看 R/U 中额外的生成、掉落类别；参考分布图选择挖掘高度。查看怪物掉落前先确认所在维度和条件。
**练习：** 对比铁、钻石、锇，制定分层挖矿计划。图表可能依赖统计、世界生成和配置，不能视作每个区块的保证，也不要照搬旧版矿物层数。

### 04. Jade｜方块与生物探查

- 固定文件：`Jade-1.19.1-forge-8.9.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/jade/files/4914105)

**用途：** 准星对准方块/生物时显示名称、所属模组、挖掘工具、内容等。
**上手：** 面向机器看顶部信息，按左 Shift 试显示详情；小键盘 0 配置，1 切显示，2 切流体探查（本机绑定）。Mac 没有小键盘可到控制界面重绑。
**练习：** 不认识的矿物先确认模组名，再在 JEI 搜配方；机器不工作时检查能量和库存。
**注意：** Jade 和 Neat 是不同用途；提示覆盖其他 HUD 时调位置或关闭部分内容，而不是卸载前置。

### 05. Jade Addons｜模组机器探查补充

- 固定文件：`JadeAddons-1.19.2-forge-3.6.0.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/jade-addons/files/4850581)

**用途：** 扩展 Jade 对额外模组方块的支持。实际显示内容随服务端与客户端选项而变。
**上手：** 对准储存、自动化、机械设备观察新增数值；按 Shift 查看更详细的内容。优先使用机器自身 GUI 核对方向、库存和输入输出。
**练习：** 找一台已供能机器，对照 Jade 显示和内部 GUI。没有单独的制作流程。

### 06. JourneyMap｜小地图与坐标导航

- 固定文件：`journeymap-1.19.2-5.9.8-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/journeymap/files/5208387)

**上手：** J 打开全屏地图，Ctrl+B 创建路标，给基地、矿洞入口、村庄、传送门、列车站加清晰名称；Ctrl+J 切换小地图显示。不同维度分别记录。
**练习：** 每次下矿先给入口设点，同时标记回家坐标；死亡后按路标返回（服务器已启用死亡不掉落）。
**注意：** 地图只会逐渐记录探索内容；它不是传送系统，也不等同 FTB Chunks 的领地保护，不能凭地图显示强制给区块加载。

### 07. FTB Ultimine｜连锁挖矿

- 固定文件：`ftb-ultimine-forge-1902.4.2-build.14.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ftb-ultimine-forge/files/5670778)

**上手：** 按住反引号键并挖掘；按住它和 Shift，再用滚轮或界面提示的方向键选择模式。Shapeless 无定形挖同类相连方块；Mining Tunnel / Escape Tunnel 挖矿道 / 逃生道；Small Tunnel 挖小隧道；Small Square (3×3) 开方形断面。
**实际配置：** 发布包默认配置 max_blocks=64、ultimine_cooldown=20 tick（约一秒；既有世界实际配置可另有覆盖）。模式、工具、饥饿、方块规则和保护区都会影响是否激活。
**练习：** 先在空地用无价值石头试挖，再用于矿脉与树木。出现 not active 时先吃食物、检查工具和领地权限；不要贴着基地建筑进行无定形挖掘。挖掘会消耗工具耐久和饥饿值（具体按服务器配置）。

### 08. Inventory Profiles Next｜背包整理与配置

- 固定文件：`InventoryProfilesNext-forge-1.19-1.10.18.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/inventory-profiles-next/files/6870339)

**上手：** 背包/箱子中点整理控制按钮，查看提示识别排序和分发操作；左侧两个灰色按钮分别进入设置与 GUI 覆盖布局编辑等相关功能。配置页可设置整理规则、锁定槽位、物品配置档等；底部 NONE 是配置档选择状态，不代表物品丢失。
**练习：** 准备一个杂物箱，试一次整理；再把工具、食物等固定快捷栏，确认补货和锁槽符合预期。
**注意：** 本包已专门修正灰色按钮布局，避免 FTB 图标重叠；不建议自行改坐标。不要在机器有专用输入槽、燃料槽或成品槽时盲目排序。

### 09. Mouse Tweaks｜鼠标快速搬运

- 固定文件：`MouseTweaks-forge-mc1.19-2.23.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/mouse-tweaks/files/3871353)

**上手：** 在支持的容器尝试拖动鼠标批量拾取/分配同类物品；滚轮在支持的容器中可快速转移物品。普通 Shift+左键批量移动仍是最稳妥方法。
**练习：** 把一箱原石分给两个箱子，观察左、右键拖动的不同效果。涉及特殊机器时先尝试一件，避免误把升级件或燃料转走。

### 10. Crafting Tweaks｜快速合成

- 固定文件：`craftingtweaks-forge-1.19.2-15.1.7.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/crafting-tweaks/files/4513858)

**上手：** 工作台和支持的合成界面可显示旋转、均分、清空等按钮。按本机绑定，K 压缩一组、Shift+K 压缩全部、Ctrl+K 压缩一项（以焦点/有效配方为准），Tab 相关快捷键用于重新填充上次合成。
**练习：** 用一组铁锭试整理成铁块，再按实际配方拆回。看鼠标提示区分均分和旋转。
**注意：** 不要在合成冲突未明确时一次大量压缩；Polymorph 能协助选择同输入不同输出。

### 11. Controlling｜按键冲突查找

- 固定文件：`Controlling-forge-1.19.2-10.0+7.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/controlling/files/4050343)

**上手：** 进入设置 → 控制 → 按键绑定，使用搜索框输入 FTB、JourneyMap、IPN 等，筛选冲突，选择一个不常用组合。
**练习：** 确认 J 只用于普通地图，M 用于领地地图，B 用于背包。红色冲突不总是故障（不同上下文可共用），实际试按才知道。
**注意：** 正式配置已做过快捷键协调，尽量不重置所有绑定。

### 12. Neat｜实体血条

- 固定文件：`Neat-1.19-32.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/neat/files/3878735)

**上手：** 靠近或看向生物即可看到血条、名称等；用于观察战斗与宠物状态，不需要额外按键或合成。
**练习：** 下矿或探险时根据血条选择攻击目标，村庄中辨认有无受伤实体。
**注意：** 部分模组自带血量 HUD，视觉重复时可改显示设置。

### 13. AppleSkin｜饥饿、饱和度与食物效果

- 固定文件：`appleskin-forge-mc1.19-2.4.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/appleskin/files/3872808)

**上手：** 将鼠标停在食物，查看饥饿/饱和度相关提示；吃之前观察食物是否值得。生存时关注食物栏，不要只看心数。
**练习：** 比较面包、普通肉和农夫乐事熟食，出门带高饱和食物。连锁挖矿会加快消耗，完全空腹时需先补食物。
**注意：** 这是信息展示，不会凭空增加饥饿值。

### 14. Enchantment Descriptions｜附魔解释

- 固定文件：`EnchantmentDescriptions-Forge-1.19.2-13.0.16.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/enchantment-descriptions/files/4736546)

**上手：** 悬停附魔书或附魔装备看用途说明；按提示键展开信息（取决于设置）。
**练习：** 对比效率、时运、精准采集、耐久、修补，然后再选择矿镐附魔。模组附魔翻译和适用条件以游戏提示为准；互斥关系不要强行合成。

### 15. Polymorph｜相同配方冲突处理

- 固定文件：`polymorph-forge-0.46.6+1.19.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/polymorph/files/5222155)

**上手：** 当工作台同样摆法有多个产物，留意结果槽附近的切换按钮；打开选择列表，选真正需要的物品，再取出产物。
**练习：** 在出现重复配方时先只做一个，不要直接 Shift 批量制作。
**注意：** 它解决合成输出歧义，不会让所有机器、矿物或供电自动兼容，也不能保证所有定制机器界面支持。本包保留经过测试的 0.46.6 版本，不要单独升级。

### 16. FTB Quests｜任务与协作目标

- 固定文件：`ftb-quests-forge-1902.5.10-build.497.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ftb-quests-forge/files/6130546)

**上手：** 点击背包左上角书本按钮，选择章节；点任务看图标、物品与依赖，完成需要的检测或手动勾选，领取存在的奖励。
**练习：** 跟随“水车工坊”完成第一片铁板，再开“农场与铁路”。和朋友共同完成任务时先确认是否在同一团队。
**注意：** 任务内容不代表硬性锁定科技。部分任务只检查物品存在，不会验证机器实际运转；自己演示一次才算学会。不要在正式服用编辑模式改变任务。

### 17. FTB Teams｜组队与共享

- 固定文件：`ftb-teams-forge-1902.2.14-build.123.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ftb-teams-forge/files/4611938)

**上手：** 点击背包左上角三人图标，创建队伍或加入同伴邀请；查看成员、团队名和权限，结合任务书和领地使用。
**练习：** 工程队统一建营地并邀请朋友，先在普通测试箱验证成员可交互。独立个人基地则分队管理。
**注意：** 共享队伍不等于自动共享所有机器、AE2 权限或所有物品，具体看设定。

### 18. FTB Chunks｜区块领地与加载

- 固定文件：`ftb-chunks-forge-1902.4.4-build.326.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ftb-chunks-forge/files/5001266)

**上手：** M 或背包地图按钮打开区块地图，选择需要保护的区块；在允许时按界面提示认领/取消，设置队友访问。区块是 16×16 的地图网格，强加载与普通认领不同。
**练习：** 先认领基地、机器房和仓库，验证陌生人不能破坏、队友可以操作。需要离线工作的产线只按需少量强加载。
**注意：** 强加载要占服务器资源；不要圈大量空地，也不要擅自对所有农场开常加载。领地权限可能导致连锁挖矿、铁路或自动化无法操作。

### 19. Curios｜饰品栏

- 固定文件：`curios-forge-1.19.2-5.1.6.4.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/curios/files/5843737)

**上手：** G 打开额外饰品槽，或点背包人物旁饰品按钮；把戒指、护符、背包等符合槽类型的物品放入。不同模组使用不同槽类别。
**练习：** 获得魔法饰品后检查它能否装备、是否需要消耗能量，并观察效果。没有相应槽时不是强行拖进去。
**注意：** Curios 本身主要提供接口，而非一整套装备。植物魔法、新生魔艺等都可能依赖它。

### 20. Patchouli｜游戏内模组手册

- 固定文件：`Patchouli-1.19.2-77.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/patchouli/files/4031402)

**上手：** 打开背包中的各模组指南书，使用目录、检索、返回和图示；缺书时用 JEI 搜英文名称如 Lexica Botania、Worn Notebook（本地翻译可能不同），按实际配方制作。
**练习：** 找到植物魔法“产魔”与新生魔艺“法术”章节，各完成第一项。内置版本手册优先于网上旧教程。
**注意：** Patchouli 是书籍框架，也会被其他模组使用，不能因为不玩其中一个魔法模组就删除。

### 21. Sophisticated Backpacks｜精妙背包

- 固定文件：`sophisticatedbackpacks-1.19.2-3.20.2.1035.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/sophisticated-backpacks/files/5194759)

**上手：** 用 JEI 合成基础背包，放物品栏、装备或放置后右键打开；本机 B 快速打开可访问背包。按需求升级材质与容量，装入拾取、过滤、补货等实际可制作升级。
**练习：** 为矿洞准备一只背包，先打开手动收纳；再装过滤/拾取类升级，仅收矿、石头，验证不会把垃圾全塞进去。
**注意：** 自动拾取可能抢走本应进入公共箱的物品；严禁在生产服试叠加未知容器漏洞。重要物品留在可备份公共仓库。

### 22. Storage Drawers｜储物抽屉

- 固定文件：`StorageDrawers-1.19.2-11.4.1.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/storage-drawers/files/5648923)

**上手：** 造普通抽屉放在仓库墙上，手持对应物品右键存入，左键取出（操作可因配置变化）。配锁定/容量升级和抽屉钥匙，避免空抽屉接受错种材料；有条件再做抽屉控制器管理相连网络。
**练习：** 铁、铜、煤、石头、木材单独建抽屉；多格抽屉放小批常用素材。用漏斗、机械动力漏斗或可兼容输送管入库。
**中后期：** AE2 储存总线可接控制器帮助统一检索。让批量材料优先入抽屉，杂物进 ME 磁盘，而不是一开始就为海量圆石制造昂贵存储元件。

## 03｜科技主线 A：工具与机械化（第 1—3 天）

### 23. Farmer's Delight｜农夫乐事

- 固定文件：`FarmersDelight-1.19.2-1.2.4.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/farmers-delight/files/5051241)

**定位：** 生存的基础生产力，先解决饥饿，不要靠空腹挖矿。
**开局：** 从草、村庄或探索寻找可种植食材；做刀具（Knife）与砧板（Cutting Board），按 JEI 用刀处理肉、菜等；根据本版配方搭炉灶、烹饪锅（Cooking Pot），锅需要下方合适热源。
**流程：** 种植与养殖 → 刀/砧板加工 → 烹饪锅放入指定食材、餐具或容器（根据配方）→ 取成品 → 公共食堂。做简单早餐或炖菜，常备可堆叠食物。
**升级：** 后续机械动力收割、Slice & Dice 自动切配、储物抽屉储存原料。食物链与科技线并行，应尽早建立。
**排错：** 原料放错、热源缺失、容器缺失、产出满是最常见问题。不同烹饪食物配方不通用，查 JEI 的锅类别。

### 24. Tinkers' Construct｜匠魂 3

- 固定文件：`TConstruct-1.19.2-3.8.5.58.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/tinkers-construct/files/6044827)

**定位：** 早中期定制工具、冶金与装备。不是旧版匠魂 2。
**起步：** 阅读 Materials and You 等本版手册；制作零件制造台（Part Builder）、匠魂工作站（Tinker Station），用可加工材料做镐头、绑定件、手柄等匹配部件，在工作站组装；损坏的匠魂工具通常按其材料在工作站修复。
**冶金：** 烧制焦黑砖/相应材料，搭初级焦黑熔炼炉（Seared Melter）及对应热源，了解浇铸台/浇铸盆、铸模、熔融材料。再做冶炼炉控制器（Smeltery Controller）、炉墙、排液口、燃料罐等，按内置手册做有效多方块；装熔融金属后用龙头浇铸零件或金属。
**强化：** 游戏内手册说明材料特性、升级和能力槽，先选耐久/效率/修复方向，不要以为所有附魔可直接套在匠魂工具上。
**验收：** 做一把可修复矿镐，用对应材料修理一次；熔一份金属并成功浇铸。不要在不知配方时把所有不同金属倒入同一炉，可能意外合金化。

### 25. Create｜机械动力 0.5.1.i（核心科技）

- 固定文件：`create-1.19.2-0.5.1.i.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/create/files/5797604)

**定位：** 以转速 RPM、应力容量/负载 SU 驱动一整套可观察的机械；不依靠 FE 启动。
**第一套工坊：**
1. 收安山岩和铁粒/锌粒，查 JEI 做安山合金、传动轴、齿轮、水轮、安山机壳、辊压机和扳手。悬停机械物品长按 W 看本版 Ponder。
2. 水轮沿水流旋转，轴心接传动轴；用齿轮、齿轮箱改变传动方向和速度。先仅连接一台机器，确认旋向。
3. 辊压机下方放工作平台（Depot）或适当皮带，投铁锭制铁板。加入磨石（Millstone）、动力搅拌器与工作盆；按 JEI 确认配方及最低转速、热源要求。
4. 用传送带、漏斗、溜槽和过滤器把输入箱、机器、输出箱连好；再加入鼓风机进行洗涤、烟熏等对应处理。
5. 进阶黄铜：下界取得烈焰人相关热源设备所需材料，按 Ponder 配置烈焰人燃烧室与工作盆搅拌。黄铜漏斗、过滤与机械手可优化生产；机械合成器适合大型自动配方。
6. 风车、蒸汽动力是扩大应力容量的后续方案，先用水轮验证小产线，再做锅炉、蒸汽引擎和稳定供水/热源。
**实战项目：** 自动压铁板：输入箱 → 漏斗 → 皮带 → 辊压机 → 输出箱。自动种植：机械收割机与轴承式结构、储存和便携储存接口按 Ponder 组合；先小规模试转。
**排错：** 停转先看应力计/工程师护目镜和轴是否转动，检查是否过载、速度不足、齿轮方向冲突或热源缺失。提高 RPM 常会增加负载；增加动力源、分割网络比盲目提速更稳妥。本包无 Create 6.x 的新版物流设计，教程请选择 0.5.1 系列。

### 26. Create: Slice & Dice｜机械动力：切配与烹饪自动化

- 固定文件：`sliceanddice-forge-2.4.0.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/slice-and-dice/files/5736626)

**定位：** 连接机械动力和农夫乐事，替代大量手动切配。
**开局：** 搜 Slicer（切片机）、Sprinkler（喷灌设备）及相关物品；按 Ponder/JEI 制作切片机，安装配方适用的刀具并接旋转动力。测试一份农夫乐事食材，通过漏斗/皮带把原料送入并收集成品。
**进阶：** 使用喷灌和该版支持的液体肥料流程，配合机械收割或人工农田，实现食材持续采集；可把切配输出送去烹饪设施。具体液体、料理、刀具损耗与热源看本版配方。
**验收：** 自动处理同一种食材至少一组，确认刀具、输出容量和食材顺序没有问题。规模扩大前确保有稳定的公共食物库存。

### 27. Create: Steam ’n’ Rails｜机械动力：蒸汽与铁轨

- 固定文件：`Steam_Rails-1.6.6+forge-mc1.19.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/create-steam-n-rails/files/5798092)

**定位：** 扩展 Create 本体铁路，增加轨道、列车和铁路设施的选择；依赖 Create 的装配、运行、时刻表和站点系统。
**步骤：** 先造 Create 铁轨、列车站、列车控制器、转向架（bogey）、车体及胶水，按 Ponder 组装一列短车。设置两个站点并实际开过弯道。装燃料/驾驶安排、配置时刻表和货站交接后再试无人运输。
**附属玩法：** 在 JEI 查看本附属的轨道材质、额外轨距和联动设施，选择一个标准轨道方案。不要把不兼容轨距随意混在同一段。
**验收：** 基地—仓库一条往返线；发运一个箱子，终点卸货。两车共线时设置信号、控制权与站点等待条件。生产服已有部分未安装其他模组的可选轨道掉落表告警，若某类轨道掉落异常先报告，不批量铺设。

### 28. Create: Enchantment Industry｜机械动力：附魔工业

- 固定文件：`create_enchantment_industry-1.19.2-for-create-0.5.1.f-1.2.9.e.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/create-enchantment-industry/files/5342348)

**定位：** 把经验与附魔处理接入机械产线，适合中期已有刷怪/经验来源后建设。
**上手：** 搜 Disenchanter（祛魔器）、Blaze Enchanter（烈焰人附魔器）、Printer（打印机）及液态经验。先用低价值附魔物品、按 Ponder 验证祛魔流程，接管道和储罐收集经验液；再根据 JEI 的输入条件布置附魔、经验或复制相关工序。
**进阶：** 使产线持续获取经验，按设备要求准备强化经验、样本或耗材；用过滤器隔离高价值装备。配合附魔说明选择工具效果。
**排错：** 液体不匹配、缺少耗材/输入、储罐满、附魔不适用都会停机。先用一件普通书或低价工具测试，不要把成套装备投入不熟悉的祛魔器。

## 04｜科技主线 B：电气化（中期）

### 先区分三个动力体系

| 能源 | 使用者 | 正确连接 |
|---|---|---|
| 旋转动力 RPM / SU | Create 及机械类附属 | 轴、齿轮、机械动力部件 |
| FE（Forge Energy）及兼容显示单位 | Thermal、沉浸工程、Mekanism、Ad Astra、AE2 入口 | 兼容能量线缆、储能、能量接收器 |
| EU / 电压等级 | IC2 Classic | IC2 专用发电机、线缆、变压器、蓄电箱 |

不要因为外观一样就混接。Crafts & Additions、New Age 提供旋转与 FE 的桥接；EU 车间独立设计。AE2 用 Energy Acceptor 接外部兼容 FE，不是直接输入 EU。FE 与机械动力转换有损耗与负载约束，不能靠电机驱动发电机创造无限能量。

### 29. Create: Crafts & Additions｜机械动力：工艺与追加

- 固定文件：`createaddition-1.19.2-1.2.3.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/createaddition/files/5099757)

**定位：** 最简单直观的 Create ↔ FE 桥梁。
**起步：** 用 JEI 查 Rolling Mill（轧机）、Alternator（交流发电机）、Electric Motor（电动机）、连接器与线材。给 Rolling Mill 接旋转动力，制作线路所需金属线/棒等。
**第一条 FE 线：** 水轮网络 → Alternator 转轴 → 使用兼容的连接器/导线或紧邻设备传送电力 → 可充能 FE 储能/机器。观察发电机是否正常转动及电量变化。反向用 FE 输入 Electric Motor，设置合适转速再接机械轴。
**验收：** 一台 Thermal 或 Mekanism 机器实际消耗所发 FE，并完成一个配方。不要把电机发出的旋转接回同一发电机当无限能源。
**选择：** 与 New Age 功能重叠，建议新手优先这一套，另一套当工程升级/独立电站。

### 30. Create: New Age｜机械动力：电气时代

- 固定文件：`create-new-age-forge-1.19.2-1.1.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/create-new-age/files/5080954)

**定位：** 更复杂的发电、加热和电机工程；与上一个附属并存但不必同时铺设。
**起步：** 制作 Generator Coil（发电线圈）、可用磁体、Carbon Brushes（碳刷）、连接用部件，悬停长按 W 查看本版线圈磁体与碳刷的结构。给轴接旋转动力、按 Ponder 配置发电结构，将输出接兼容 FE 缓冲。
**升级：** Basic/Strong Motor 与扩展组件将电能转为旋转；Energizer（充能器）按配方使用旋转和电力制作特殊材料。锅炉加热器、热传输和后期反应堆属于独立热力工程，先在创造测试世界按本版手册验证热量、冷却/燃料和边界，再建生存电站。
**验收：** 让发电结构连续供应一台测试机器，确认方向和输入输出，不追求瞬间满负荷。
**注意：** 内置 Monkey Edition 数据包是可选的限制配方模式，正式服保持现状，不要为“更真实”自行启用或删除配方。

### 31. Immersive Engineering｜沉浸工程

- 固定文件：`ImmersiveEngineering-1.19.2-9.2.4-170.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/immersive-engineering/files/5222176)

**定位：** 有实体线缆、工程师锤、多方块的工厂。适合标准 FE 基础设施和钢铁生产。
**开局准备：** 搜 Engineer's Manual（工程师手册）、Engineer’s Hammer（工程师锤）、Coke Oven（焦炉）、Blast Furnace（高炉）、各类工程结构方块。阅读手册多方块逐层图，按结构放齐，再对指定方块用锤激活。
**步骤：** 建焦炉产焦煤及杂酚油，妥善储存副产液体；建粗制高炉用对应燃料生产钢。先做水轮/风车与 Kinetic Dynamo 等入门发电或其他本包 FE 来源；用接线端、继电器与匹配等级导线送电。用电容器缓冲，再做 Crusher（粉碎机）、Metal Press（金属冲压机）等多方块，按手册配模具。
**实战：** 规划“焦煤/钢 → 钢板/机械零件 → 供电和金属加工”的厂房；用传送带把输入运入机器，输出送抽屉。
**排错：** 多方块必须方向、材料、数量正确；用手册看端口，不随便插线。电缆等级、最大连接距离、能量源和终端方向均需正确；不要把 IE 线缆直接连接 IC2 EU。接触带电线路有游戏内伤害风险，合理布线。
**取舍：** 与热力和 Mekanism 都能处理矿物，IE 更适合大工厂、钢材和工程风格，不必为相同功能复制所有机器。

### 32. Thermal Foundation｜热力基础

- 固定文件：`thermal_foundation-1.19.2-10.3.1.57.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/thermal-foundation/files/4782926)

**定位：** 热力系列的矿物、合金、齿轮与组件基础，不是单独一套完整机器。
**准备：** 在 JEI 搜 Tin、Lead、Silver、Nickel、Bronze、Electrum、Invar 等本包实际存在的材料。保留铜、锡、银、铅、镍等，并在抽屉分类。沿 R/U 查齿轮、机器框架、线圈、合金配方。
**练习：** 选择一种合金，先看其混合/熔炼配方，做一份给后续热力机器。Almost Unified 会统一许多同标签产物，但矿石产率、专用零件和能量制式不一定一致。
**注意：** 本包有 Foundation、Expansion 和 CoFH Core；未安装 Thermal Dynamics、Thermal Innovation 等其他独立模块，不能按旧教程假定有热力全系列管道。

### 33. Thermal Expansion｜热力膨胀

- 固定文件：`thermal_expansion-1.19.2-10.3.1.25.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/thermal-expansion/files/4782929)

**定位：** 紧凑、模块化的 FE 工业机器，适合一间小型自动加工室。
**第一套机器：**
1. 用已有 FE 电站供电，或做 Stirling Dynamo（斯特林发电机）按照对应燃料配方发电。将输出接兼容线缆或直接接相邻接受端，先验证功率。
2. 搜 Machine Frame、Pulverizer（磨粉机）、Redstone Furnace（红石炉），做框架和线圈等材料后组装机器。
3. 接入磨粉机，将一份原矿/矿石放入，看 JEI 的实际产品数量和副产物；将粉末送到红石炉并取锭。不要套用旧版“每个原矿必定双倍”的结论。
4. 打开机器 GUI 的侧面配置，设定输入面和输出面，启用适用的自动输出/红石控制；检查目标箱有没有空间。可以让两台相邻或用本包 Mekanism 物流管/机械动力运送物品。
5. 进阶用 Induction Smelter（感应炉）做合金，用适用增效组件（Augments）调整速度、耗能、效率；也可用 Sawmill 等专用加工。增加机器前核算供电，发电机先有储能。
**验收：** 一次投少量矿物，完成粉碎-熔炼-入库；输入面朝向确认后再自动投料。
**定位区别：** 热力做紧凑常规加工；高阶复杂矿物增产交给 Mekanism，动态工艺交给 Create；不重复铺设三套同样的矿物线。

### 34. IC2 Classic｜工业时代 2 经典版

- 固定文件：`IC2Classic-1.19.2-2.1.3.5.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ic2-classic/files/9532480)

**定位：** 经典 EU 电力、电压分级和专用工业机器，属于独立科技路线，与旧 IC2 Experimental 不完全相同。
**第一电站：**
1. 查本版指南/JEI，获取橡胶、铜等导线和电子元件所需材料。别先做高压机器。
2. 搜 Generator（发电机）、BatBox（基础蓄电箱）、Macerator（打粉机）、Electric Furnace（电炉）；核对设备额定电压、电缆规格。
3. 先由低压发电机烧入燃料，把输出接同等级专用电缆和基础蓄电箱，确认输出朝向；供一台低压打粉机，投一份有效矿物，取出粉再熔炼。
4. 进阶做提取、压缩、储能和电动工具，升级设备时优先检查 EU 电压等级、线路容量与变压器。高压侧与低压侧明确隔离；不可直接接未知电压源。
**验收：** 用低压系统给两台机器正常供能并完成矿粉入炉。与 FE 车间分别设独立开关和仓储接口。
**注意：** IC2C 版本专属的 EU/t、线缆损耗、机器过压行为按本机提示/手册；老 IC2 视频不能作为精确数值依据。保留 IC2 是为了经典工业玩法、电动工具和独立技术树，而不是重复全套 FE 生产线。

## 05｜科技主线 C：化工、数字化与太空（中后期）

### 35. Mekanism｜通用机械

- 固定文件：`Mekanism-1.19.2-10.3.9.13.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/mekanism/files/4644795)

**定位：** 高吞吐加工、自动传输、化学处理与中后期自动采矿。本包只有 Mekanism 核心 JAR，未安装 Mekanism Generators、Tools 等独立附属，因此不要按该附属教程找风力、燃气发电机或聚变堆。
**第一步材料与电：** 采锇矿、铁、煤和红石，借助已有 FE 发电体系。先造 Metallurgic Infuser（冶金灌注机），按 JEI 区分物料输入和灌注材料：红石相关配方用于合金/控制电路链，碳相关配方用于钢材链；灌注类型切换时确认清空残余灌注材料。
**第二步加工：** Enrichment Chamber（富集仓）处理对应矿物、富集灌注料；Energized Smelter（充能冶炼炉）熔粉。按实际 JEI 计算原矿与矿石产量，不套用旧时代矿石倍数。
**第三步物流：** Universal Cable 输送能量、Logistical Transporter 输物品、Mechanical Pipe 输液体、Pressurized Tube 输适用化学物质。用 Configurator（配置器）设连接方式、机器侧面输入输出和自动弹出；每次只测试一条管线。
**第四步化工：** 先理解水、电解分离机、氧/氢及气体储存，建 Purification Chamber、Crusher 等进阶矿处理链。更高阶使用注入、化学处理设施及所需反应物；根据 JEI 和版本 Wiki 逐个确定配方、气液类型、耗电和排空规则。
**第五步工厂：** 用对应工厂升级提升并行槽位，速度/能量升级根据供电预算安装。后期 Digital Miner（数字型采矿机）设置目标过滤、区块范围和输出；确认区块权限及每次开机影响，不要同时开很多台。
**验收：** 冶金灌注 → 常规加工 → 输出到公共仓；再实现一条进阶矿物处理链。将 UI 各侧面、管线、能源和物品分开排错。当前 FE 电站优先考虑热力、沉浸工程或 Create 发电附属。

### 36. Applied Energistics 2｜应用能源 2（ME 系统）

- 固定文件：`appliedenergistics2-forge-12.9.12.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/applied-energistics-2/files/6223556)

**定位：** 不是一般发电模组，而是数字存储、跨机器物流、自动合成网络。
**准备：** 查本版 Certus Quartz（水晶）、Fluix Crystal、陨石及压印模板获得方式；做 Charger（充能器，视材料需要）、Inscriber（压印器），根据 JEI 找逻辑、计算、工程处理器工序，把每种压印片与红石按配方组合。
**最小 ME 网络：** Energy Acceptor（能源接收器）接兼容 FE → ME 线缆 → ME Drive（驱动器）与 1k/4k 等存储元件 → ME Terminal 或 ME Crafting Terminal。若有长期组网需求加能源元件缓冲；先插一张元件验证存取。ME Chest 可作为更简单的起步仓。
**通道：** 无控制器的临时网络最多八个消耗通道的设备（默认通道机制）；普通 ME 线最多 8、致密线最多 32，控制器用于扩大网络。把通道和供电分开排查，不是有电就必然所有设备在线。
**连接工厂：** Import Bus 拉回机器成品、Export Bus 提供指定物料、Storage Bus 访问储物抽屉控制器，配置过滤与优先级，批量原料优先留抽屉。不要让输入/输出形成循环。
**自动合成：** 制作 Pattern Encoding Terminal、空白样板、Pattern Provider 与 Molecular Assembler 等；先编码一个简单工作台配方，建设 Crafting CPU（至少具备合适合成存储），下单试合成；加工型样板连接外部机器和回收成品流程，准确录入产物。
**验收：** 存入铁锭与红石，断开电源观察网络状态并恢复；接入抽屉，再发起一个自动合成订单。先保管备用储存方案，磁盘不可随意丢失；权限按服务器及多人设置检查。

### 37. CC:Tweaked｜计算机（Lua 自动化）

- 固定文件：`cc-tweaked-1.19.2-1.101.4.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/cc-tweaked/files/5005332)

**定位：** 让游戏内电脑用 Lua 控制红石、外设及海龟等。本模组本身不代替机器的供电与物流。
**上手：** 用 JEI 做 Computer、Monitor、Turtle 等；放电脑后右键终端，输入 `help`、`list`、`edit status`、`lua` 等了解环境。电脑相邻外设可以用位置名，也可用有线调制解调器与网络线接远端。
**第一段程序：** 把显示器放电脑上方，新建脚本 `edit status`，输入以下内容，保存退出并运行 `status`。
```lua
local m = peripheral.wrap("top")
if m then
  m.clear()
  m.setCursorPos(1, 1)
  m.write("Workshop online")
else
  print("Monitor not found")
end
```
**下一步：** 用 `peripheral.getNames()` 与 `peripheral.getMethods(name)` 查看设备；用 `redstone.setOutput("back", true)` 输出信号，再在测试灯上验证是否符合预期。海龟自动采集要规划燃料、工具、输出和返回逻辑。
**注意：** 不从陌生站点直接执行脚本；循环中适当 sleep，避免持续重负载；先做只读状态监控，再控制正式车间。

### 38. Advanced Peripherals｜高级外设

- 固定文件：`AdvancedPeripherals-1.19.2-0.7.37r.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/advanced-peripherals/files/5788543)

**定位：** CC:Tweaked 的跨模组接口，把 AE2 和其他可用外设接到 Lua 电脑。
**起步：** 搜 ME Bridge（ME 接口）、对应探测器或外设，确认 JEI 配方与实际接口。把 ME Bridge 接有效 ME 网络、电脑贴邻或用有线网络连接，使用 `peripherals` 或上一个章节的 API 识别设备。
**练习：** 在 Lua 终端观察接口名及 `peripheral.getMethods("right")`（假设桥在右边）；仅调用本版实际支持的读取方法，显示库存或状态。再对接监控屏、阈值指示灯和红石停机逻辑。
**注意：** API 方法名、权限和可读取字段会随版本变化；先自省方法，不要套新版代码。没有 Refined Storage 本体，不发展 RS Bridge 路线。切勿让电脑无限循环导出所有贵重物品或不断请求自动合成。

### 39. Ad Astra｜太空探索

- 固定文件：`ad_astra-forge-1.19.2-1.12.7.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ad-astra/files/4643668)

**定位：** 科技末端的行星探索。需要成套材料、FE、燃料与生存后勤。
**地面准备：** 按 JEI 查钢材、Desh 等行星材料的来源，做 NASA Workbench、Fuel Refinery（燃料精炼机）、Oxygen Loader（氧气装载机）、Launch Pad（发射台）。先用 FE 驱动设施，用实际版本配方获取火箭燃料，不假定任意油都可用。
**一级火箭：** 用 NASA 工作台组装 Tier 1 Rocket，按提示放在发射台、准备燃料、穿好宇航服与氧气装备并充氧；上火箭前确认工具、食物、氧气储备、回程所需资源和服务器同行安排。
**第一目的地：** 选择一级火箭可达的月球，落地后先建立能量/氧气供应和安全区域，再采集月球资源。不要在缺氧环境裸露探索，不要为追求高级火箭先耗完回程燃料。进阶通过相应星球原料制作升级氧气/温度防护和下一等级火箭。
**验收：** 正常抵达月球并安全返回基地，再考虑火星等其他目的地；任务书最后有发射场与月球合影目标。
**注意：** 具体维度、火箭等级、燃料和氧气设备请以已安装 1.12.7 版的 Astrodux（游戏内指南）及 JEI 为准，新版本可能不同。

### 40. Immersive Aircraft｜沉浸式飞行器

- 固定文件：`immersive_aircraft-0.7.11+1.19.2-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/immersive-aircraft/files/6235341)

**定位：** 中期探索与交通捷径，不是太空火箭。
**上手：** 搜 Airship（飞艇）、Biplane（双翼机）、Gyrodyne（旋翼机）等，依照本版 JEI 准备翼、发动机、船体、燃料或适用配件。在基地开阔平坦场地放置，右键乘坐，按控制菜单查看起飞、方向、升降、下机、燃料及升级槽。
**练习：** 低空短距离试飞，在熟悉地形安全降落；再用于找村庄、结构和跨地形运输。设好航点，避免在空中燃料耗尽或失去回程方向。
**注意：** 飞行器不是传送，受装载、燃料、碰撞、区块和环境影响；别直接用珍贵物资测试远航。

## 06｜魔法、战斗、探索与小镇（平行主线）

### 41. Botania｜植物魔法

- 固定文件：`Botania-1.19.2-440.2-FORGE.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/botania/files/5608807)

**定位：** 以功能花、魔力网络和巧妙自动化为核心，可与机械动力并行，不是 FE 科技树。
**起步：** 采集各色神秘花，做 Lexica Botania（植物魔法词典）、Petal Apothecary（花药台）、Pure Daisy（纯粹雏菊）。按词典进行花瓣配方与水/种子步骤。围绕纯粹雏菊摆木头和石头，等待转化活木与活石。
**产魔：** 造 Endoflame（火红莲）、Mana Spreader（魔力发射器）、Mana Pool（魔力池）、Wand of the Forest（森林法杖）。将可接受的燃料少量投入火红莲周边，确保产魔花与发射器绑定/范围正确，魔力发射器朝魔力池发射。
**消耗魔力：** 按 JEI/词典将材料在魔力池转化为魔力钢、魔力珍珠、魔力钻石等，再做符文祭坛与进阶功能花；符文祭坛需要正确魔力输入及书中要求的完成步骤。后续可做自动化功能花、自然祭坛及盖亚挑战。先验证魔力持续增长和资源支出。
**实战：** 一个小型可控供燃料产魔花园，魔力池作储存，避免大量燃料实体堆地；用 Create/红石按需求投放。饰品装备到 Curios 对应槽。
**区别：** Botania Mana ≠ Ars 个人魔力/Source ≠ FE；不能直接混接。与新生魔艺并存，用花园自动化与装备为主。

### 42. Ars Nouveau｜新生魔艺

- 固定文件：`ars_nouveau-1.19.2-3.23.0.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ars-nouveau/files/5171729)

**定位：** 自定义法术、魔源、魔法装置与生物助手；更适合个人施法和魔法功能。
**起步：** 搜 Worn Notebook 及 Novice Spell Book（新手法术书），按 JEI 制作。按 C 编辑法术：先选形态（例如 Projectile 投射），再选效果（例如 Harm 或 Break，取决于已学符文），附加适用强化，保存到法术槽。右键使用法术书施放；X/Z 切槽，V 打开选槽提示（本机绑定）。
**魔源产业：** Imbuement Chamber（灌注室）制作 Source Gem（魔源宝石），按实际配方放青金石/紫水晶等；配置 Sourcelink（魔源收集装置）和 Source Jar（魔源罐）供附近设备消耗，农业类收集装置可结合农田。使用 Scribe’s Table（抄写台）解锁新符文：手持法术书右键桌子打开符文目录，选中想学的 glyph，按上方显示的材料逐样投入桌上，并满足经验等级需求。完成后获得新符文并按提示学习；Blank Parchment 是另一条用于抄写现有法术的路线，不是新符文的必需品。
**进阶：** Enchanting Apparatus（附魔装置）与 Arcane Core（奥术核心）、对应基座搭结构；按书中的摆放距离和材料制作魔法装备、法术升级和自动化助手。个人施法魔力与储罐 Source 作用不同。
**练习：** 在空地做一个实用照明/采掘或战斗法术（取决于已学习 glyph），离开正式建筑测试范围和魔力消耗。再做一个魔源宝石并用实际装置完成配方。
**注意：** 不在朋友基地随意测试破坏法术；伤害、范围和领地权限受配置限制。不要用 Botania 魔力发射器直接供 Source。

### 43. SlashBlade｜拔刀剑

- 固定文件：`SlashBlade-1.19.2-0.0.8.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/slashblade/files/4346941)

**定位：** 独立近战武器体系，核心是刀的进阶、连招、斩击与收刀。
**开局：** 在 JEI 以 `@slashblade` 查木系起始刀、可升级刀、锻造材料或修复物；从可做的基础刀开始，阅读刀的提示（耐久、杀敌数、精炼、能力等实际字段）。
**操作：** 在空地用左右键、潜行和移动组合进行本版刀的攻击，观察样式评级和出招；根据控制列表/物品提示确认特殊攻击绑定。升级链按 JEI 对目标刀查看前置材料及可能的统计条件，不套用 1.12 旧版附属“最后的太刀匠人”教程（未安装）。
**练习：** 先用普通怪物熟悉攻击节奏，不在有队友/村民的地方测试范围斩击；保留备用刀和修复材料，逐步挑战暮色森林。

### 44. The Twilight Forest｜暮色森林

- 固定文件：`twilightforest-1.19.2-4.2.1518-universal.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest/files/4389567)

**定位：** 独立冒险维度，按 Boss 进度逐步解锁区域。
**进入：** 在主世界做 2×2 水池，周围以花、蘑菇等合适自然植物布置，按本版进度提示投入钻石开启传送门。在入门点建安全区、标记回程入口。
**常规路线：** 娜迦 → 巫妖 → 沼泽米诺陶与九头蛇、黑暗森林骑士幻影与暮色恶魂、冰雪区雪怪与冰雪女王等（区域相应前置以进度页面为准）；后续继续探索高地区域。先观察成就/区域锁定提示，不强闯受保护区。
**练习：** 两人带盾、食物、护甲、地图路标与回收背包，挑战娜迦后检查战利品与后续进度。Lootr 若适用于宝箱，队友各自领取。
**注意：** 不要在未经测试的维度里大规模强加载；Boss 首杀触发和维度解锁是游戏剧情，不等同于科技任务强制要求。

### 45. Alex's Mobs｜Alex 的生物

- 固定文件：`alexsmobs-1.21.1.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/alexs-mobs/files/4159154)

**定位：** 增加多种有生态行为的生物、掉落、互动和驯养机会。
**上手：** 搜 Animal Dictionary（动物图鉴），用其了解目标生物生态、食物、互动与掉落。发现新动物先用 Jade/图鉴辨认；不是所有生物都可驯养，也不是所有友好。
**练习：** 找一只自然生成生物，记录栖息环境与食物；选择图鉴明确支持的互动。若需要某种材料，查 JEI 用途和 JER 掉落。
**注意：** 别用活物堆积代替自动化资源产线；大量实体会增加服务器负载。

### 46. Nature's Compass｜自然罗盘

- 固定文件：`NaturesCompass-1.19.2-1.9.7-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/natures-compass/files/3923765)

**上手：** 搜 Nature's Compass，制作后右键打开生物群系列表，按名称选目标开始查找。按指向和界面距离导航，找到后标记 JourneyMap 航点。
**练习：** 搜沙漠、丛林、雪地等需要的生物群系；提前打包食物与回家装备。
**注意：** 只查生物群系，不保证村庄、矿物或地牢就在范围内；能查到的地形受维度、世界种子和服端设置影响，找不到不要反复超大范围查询。

### 47. Explorer's Compass｜探险家罗盘

- 固定文件：`ExplorersCompass-1.19.2-1.2.4-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/explorers-compass/files/3923911)

**上手：** 制作后右键选择当前维度实际存在的结构，例如村庄或可定位地牢；选择搜索、按罗盘提示方向前往。
**练习：** 先找附近村庄确认 MCA 和物资情况，再找地牢。探索前用地图标记营地。
**注意：** 搜索结果取决于世界生成和结构配置，不保证查到所有模组结构或安全可达。别在多人服高频搜索。

### 48. YUNG's Better Dungeons｜更好的地牢

- 固定文件：`YungsBetterDungeons-1.19.2-Forge-3.2.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/yungs-better-dungeons/files/4073204)

**定位：** 世界生成增强，无需制造机器或使用开关；自然探索时发现重新设计的地牢。
**玩法：** 准备盾、武器、食物与火把，在新探索区块寻找生成结构。用 Jade 确认方块、地图标记入口，逐间清理怪物和陷阱，再开箱。
**注意：** 已经生成的旧区块不会因为模组存在自动全部重建；寻找新地形更合理。与 Lootr 一起改善多人搜刮体验，但不保证每种箱子都适用。

### 49. Lootr｜独立战利品箱

- 固定文件：`lootr-forge-1.19-0.4.28.74.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/lootr/files/5636718)

**上手：** 在探索中遇到该模组标识的战利品容器时右键打开，通常每名玩家拥有独立生成的战利品。朋友随后也应亲自打开，而不是由一人把所有普通箱搜空。
**练习：** 两名玩家进入同一个适用的地牢宝箱，各自核对自己的收获。
**注意：** 不是所有普通储物箱都是 Lootr；同一个人不应假定可以重复刷新。服务器保留原有世界，已生成的箱子可能与新生成结构表现不同。

### 50. MineColonies｜模拟殖民地

- 固定文件：`minecolonies-1.19.2-1.1.628-BETA.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/minecolonies/files/5617587)

**定位：** 建立由殖民地居民承担建筑、运输、农业等工作的小镇，不是凡家物语的村民系统。
**第一阶段：** 寻一块够大、相对平坦且不与现有基地冲突的地形；搜 Supply Camp/Ship（补给营地/船）和 Build Tool（建造工具），按本版界面放置营地，取得市政厅与建造工具。放置 Town Hall 并按提示创建殖民地；邀请好友权限，选择建筑风格和方向。
**第二阶段：** 优先造 Builder's Hut（建筑工小屋），安排建筑工，用建造工具预览范围和材料需求；指定建造订单、把所有需要的原材料放进对应库存。建筑工完成自己的工棚后逐步建市政厅、住宅、餐厅/农田等，保证居民有住处和食物。
**第三阶段：** 建 Warehouse（仓库）与 Courier（快递员）设施，处理请求系统；居民工作地点设置合理距离，之后发展矿工、伐木工、工匠、研究等。提升等级前解决材料与运输瓶颈。
**验收：** 建筑工成功完成第一个建筑，居民有食物并能持续工作；观察请求单而不是盲目塞材料。
**注意：** 殖民地权限与 FTB 领地可能叠加，先在空地试运转；不要开很多居民和强加载区块。MCA 村民不是殖民地工人，两者可独立发展；出现工作站冲突以两个系统各自的设定为准。

### 51. MCA Reborn｜凡家物语

- 固定文件：`minecraft-comes-alive-7.5.20+1.19.2-universal.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/minecraft-comes-alive-reborn/files/7707248)

**定位：** 将村庄居民变成更具人格和关系系统的 NPC，增加社交、家庭与村民日常。
**开局：** 用 Explorer's Compass 或探索找村庄，先查看村民外观和右键互动菜单，尝试交谈、送礼、交易等可用选项，观察关系与心情。玩家外观菜单（本机 U 在相应上下文）与村民互动是不同功能。
**进阶：** 按本版指南和关系条件发展求婚/结婚、家庭及村庄互动。物品如订婚/结婚戒指、寻村民工具按 JEI 查询，不能只靠强制送道具跳过关系条件。
**实战：** 选一座有居民的村庄，先加照明、防怪、床和工作设施，再与普通住民互动。若原有村庄没有人，搜索新生成村庄并确认是否存在被杀死、生成范围、旧区块或配置问题；不要直接判定模组没装。
**多人注意：** 玩家数据、关系、居民与家庭属于世界进度。MCA 已恢复，迁移测试确认村民实体类型仍在，但自然生成及所有互动尚未逐项验证。不要未经备份禁用 MCA 或进行批量村民转换。

### 52. Chipped｜装饰方块

- 固定文件：`chipped-forge-1.19.2-2.1.5.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/chipped/files/4558849)

**定位：** 通过多种主题工作台将普通方块加工为大量纹饰和建材。
**上手：** 在 JEI 搜 Chipped 工作台，选择石工、木工等对应类别桌；放入可加工的基础方块，在可用样式中选择目标纹理，取出所需数量。配合 JEI R/U 验证转换关系。
**练习：** 用一组圆石、玻璃或木材试做仓库墙、地板与窗样式；先小样比较再批量铺设。
**注意：** 大量装饰类别不改变原始材料强度的所有属性；实际行为看物品描述。不要把任意纹饰块当成多方块机器必需的原材料。

### 53. Domum Ornamentum｜殖民地装饰建材

- 固定文件：`domum_ornamentum-1.19-1.0.146-BETA-universal.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/domum-ornamentum/files/4817362)

**定位：** MineColonies 建筑样式的重要配套，也可供玩家自定义建材。
**上手：** 搜 Architect's Cutter（建筑师切割台），将符合类别的材料放入，选择模型与材质组合，预览后取出。殖民地请求指定 Domum 方块时，核对形状与材质组合，不只是名称相似。
**练习：** 做一块与殖民地请求一致的墙面/屋顶/木饰方块，再交给建筑工；也可制作自己的基地装饰。
**注意：** 与 Chipped 的纹理变化不同，一些建筑材料具有组合属性，公共仓库按具体样式分类；不要移除它，否则殖民地很多样式无法正确使用。

## 07｜整合规则、性能与维护（不用在生存里“开科技”）

### 54. Almost Unified｜材料统一

- 固定文件：`almostunified-forge-1.19.2-0.8.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/almostunified/files/5739465)

**用途：** 尽可能统一相同标签的矿石、矿粉、锭、齿轮、板、棒等常见材料产出，减少多个模组重复物品。
**本包规则：** 优先序 minecraft → kubejs → crafttweaker（配置中的预留项，实际未安装）→ create → immersiveengineering → mekanism → thermal；实际选择取决于标签与是否具备该材料。配置启用常见 forge 标签及 JEI 重复项隐藏。
**玩法：** 用 JEI 确认输出；同一通用矿粉优先送同一抽屉。如有兼容不良，用指定配方而不是擅自统一标签。它不统一 FE/EU，不保证所有材料、机器输入或掉落完全相同。

### 55. KubeJS｜整合包脚本

- 固定文件：`kubejs-forge-1902.6.2-build.73.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/kubejs/files/5408722)

**用途：** 管理员可借助 JavaScript 脚本调整配方、事件和标签。本包自带 workshop_book.js 等整合配置；普通玩家不需要手写代码。
**上手：** 游玩时以 JEI 显示的实际配方为准，遇到与官方不同的配方先确认脚本影响。运维在测试实例改脚本，保留版本、备份并重启验证，勿在正式服随意加载陌生脚本。
**注意：** 本包的任务路线不是靠脚本硬性科技门槛；不承诺移除所有重复配方。

### 56. ModernFix｜内存与加载优化

- 固定文件：`modernfix-forge-5.18.1+mc1.19.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/modernfix/files/5803581)

**用途：** 自动改善部分加载、内存使用和兼容性。已经在正式版验证过启动，但不代表所有性能告警消失。
**操作：** 无须合成或按键；保持发布配置。性能问题先复现并读取日志，不直接修改 mixin 开关；不同时装多个未知优化补丁。

### 57. FerriteCore｜内存占用优化

- 固定文件：`ferritecore-5.0.3-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ferritecore/files/4117906)

**用途：** 自动减少游戏中数据结构的内存开销，适合大型整合包。
**操作：** 默认生效；用实际 Java 堆和进程内存对比，不需要游戏操作。不要误认为它会直接解决 TPS、网络延迟或 GPU 瓶颈。

### 58. spark｜性能诊断

- 固定文件：`spark-1.10.37-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/spark/files/4505309)

**用途：** 分析服务器 tick、CPU、内存，定位卡顿来源。
**服主管理：** 拥有权限时尝试 `/spark tps` 查看性能、`/spark profiler start` 在异常场景短时间采样，然后 `/spark profiler stop` 获取报告（实际命令和权限按帮助/Tab 补全）。已有采样时不要重复启动；不要公开内部报告链接。
**读数：** 目标 TPS 20，平均 MSPT 应低于 50ms；空服良好不代表很多机器/玩家同时在线也达标。优先查实体、区块、机器和强加载，而非一味加内存。

### 59. Chunky｜区块预生成

- 固定文件：`Chunky-1.3.38.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/chunky-pregenerator-forge/files/3970964)

**用途：** 管理员提前生成地图区域，减轻多人同时探索新区块时的瞬时负担。
**服主管理：** 在空服或维护窗口先备份；按本版帮助设置世界/维度、中心、形状、半径，先小范围测试，例如 `/chunky center 0 0`、`/chunky radius 256`、`/chunky start`（以前置选择和实际命令补全为准），监看进度、磁盘与 CPU，必要时暂停。
**注意：** 预生成是高负载和占磁盘操作，不是常驻强加载；不能用于“重生”已探索区块，扩范围要谨慎，不在玩家正常游玩时贸然执行。

### 60. Clumps｜经验球合并优化

- 固定文件：`Clumps-forge-1.19.2-9.0.0+14.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/clumps/files/4153347)

**用途：** 合并部分经验球实体，减少刷怪场、经验产线的实体压力。
**操作：** 自动生效；正常拾取经验即可。不要因此无限制积累经验球，刷怪场及时收集和停机。

### 61. Embeddium｜客户端渲染优化

- 固定文件：`embeddium-0.3.18.1+mc1.19.2.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/embeddium/files/5539178)

**用途：** 提升客户端渲染效率和图形设置可调性，不改善服务器逻辑 TPS。
**上手：** 在视频设置逐项调整渲染距离、粒子、画质；先比较同一地点 FPS（F3）。建议在复杂机械、村庄、地下和多人场景分别测试。
**注意：** 不要随意叠装 OptiFine 或其他替换渲染器。Entity Culling 未加入正式版，待专门 A/B 测试后再决定，不计入 83 个模组。

### 62. ConnectedTexturesMod (CTM)｜连接纹理

- 固定文件：`CTM-1.19.2-1.1.6+8.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ctm/files/4393695)

**用途：** 为支持它的视觉资源/方块提供连接或特殊纹理效果。
**操作：** 自动生效，无需造机器；若某些方块接缝有特殊效果，不是故障。模型异常优先检查资源包、渲染器和版本组合，不从正式客户端盲目移除。

## 08｜依赖及公共组件（保留即可）

以下每个条目都对应独立 JAR；依赖有客户端/双端之分，不能把“没有玩法”误判成没用。正常游玩无须配置或合成。发布版不会因为你不玩某条路线就自动删除其依赖。

### 63. Kotlin for Forge｜Kotlin 环境

- 固定文件：`kotlinforforge-3.12.0-all.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/kotlin-for-forge/files/4513187)

为使用 Kotlin 编写的 Forge 模组提供运行环境。玩家不用操作；缺失可能导致模组无法加载。不要独立更新 Kotlin 版本。

### 64. Botarium｜资源与能量接口

- 固定文件：`botarium-forge-1.19.2-1.9.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/botarium/files/5118248)

为使用该公共库的模组提供跨平台资源、物品/流体/能量等接口。与电气时代、太空等实际依赖需成套保留；自身不等于一个可独立使用的发电系统。

### 65. Structurize｜结构预览与建造

- 固定文件：`structurize-1.19.2-1.0.689-RELEASE.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/structurize/files/5082612)

为殖民地提供建筑样式、预览/结构放置相关基础设施。生存中通过 MineColonies 的 Build Tool 选择样式、旋转、对齐位置；不使用管理员扫描/粘贴工具来跳过材料或建造。依赖建筑风格和权限。

### 66. Multi-Piston｜殖民地配套组件

- 固定文件：`multipiston-1.19.2-1.2.25-ALPHA.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/multi-piston/files/4372604)

为殖民地等结构和专用机械逻辑提供多功能活塞相关组件。正常通过殖民地建筑及请求系统使用；如果 JEI 中出现相关专用方块，按本版用途，不为普通红石电路必然替代原版活塞。

### 67. Mantle｜匠魂基础库

- 固定文件：`Mantle-1.19.2-1.10.48.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/mantle/files/6044700)

支持匠魂的材料、书籍及公共功能。正常通过匠魂界面和指南体验，无独立主线；不要从客户端或服务端单删。

### 68. Architectury API｜跨平台接口

- 固定文件：`architectury-6.6.92-forge.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/architectury-api/files/5137942)

为使用 Architectury 的模组提供通用运行接口，包括本包中 MCA 等。玩家无需操作；版本需与 1.19.2 Forge 依赖匹配。

### 69. Citadel｜生物与动画基础库

- 固定文件：`citadel-2.1.4-1.19.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/citadel/files/4556677)

Alex's Mobs 等使用的实体、动画及数据基础。不要因为只是依赖就删除；生物玩法在 Alex's Mobs 章节。

### 70. YUNG's API｜结构生成接口

- 固定文件：`YungsApi-1.19.2-Forge-3.8.10.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/yungs-api/files/4876062)

YUNG 地牢系列需要的公共世界生成组件。保持已测试版本；没有单独的合成或地牢任务。

### 71. Resourceful Lib｜公共功能库

- 固定文件：`resourcefullib-forge-1.19.2-1.1.24.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/resourceful-lib/files/4477753)

提供资源相关模组需要的基础功能，供 Ad Astra 等依赖。没有单独工业路线，按依赖成套安装。

### 72. Resourceful Config｜配置框架

- 固定文件：`resourcefulconfig-forge-1.19.2-1.0.20.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/resourceful-config/files/4444198)

为相应模组提供配置处理/界面。正常保持默认整合配置，不应自行同步未验证的新版本或重置配置。

### 73. GeckoLib｜实体与物品动画库

- 固定文件：`geckolib-forge-1.19-3.1.40.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/geckolib/files/4407241)

为使用 GeckoLib 的模组提供动画功能；例如新生魔艺等的模型与动画依赖。玩家无独立操作，模型问题先查渲染兼容而不是删除。

### 74. BlockUI｜殖民地界面库

- 固定文件：`blockui-1.19.2-1.0.140-BETA.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/blockui/files/5064909)

为殖民地及相关模组提供图形界面组件。通过建筑请求/管理界面间接使用；不等于单独需要学习的 GUI 模组。

### 75. Rhino｜脚本运行库

- 固定文件：`rhino-forge-1902.2.3-build.284.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/rhino/files/4953345)

为 KubeJS 提供 JavaScript 运行支持；普通玩家仅使用最终配方与脚本产生的功能，管理员不单独升级。

### 76. FTB Library｜FTB 系列公共库

- 固定文件：`ftb-library-forge-1902.4.2-build.701.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/ftb-library-forge/files/8230545)

提供 FTB 模组共用的界面、数据及相关功能。任务书、团队、区块、连锁挖矿依赖生态的一部分；保持相容版本。

### 77. Item Filters｜任务和物品过滤支持

- 固定文件：`item-filters-forge-1902.2.9-build.51.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/item-filters/files/4553326)

为 FTB 任务等提供按标签/条件识别物品的功能。玩家按任务接受的物品范围交付，不能只看图标误以为必须某一模组的具体同类材料；本身无独立科技产线。

### 78. Sophisticated Core｜精妙系列核心库

- 固定文件：`sophisticatedcore-1.19.2-0.6.4.730.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/sophisticated-core/files/5870031)

精妙背包升级、库存及相关公共功能的基础。玩家通过背包使用，正常不改变核心库。

### 79. Carbon Config｜配置支持库

- 固定文件：`CarbonConfig-1.19.2-2.0.2.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/carbon-config/files/8018088)

IC2 Classic 等组件的配置机制依赖。已经在测试版保留指定文件，虽然 CurseForge 可能提示更新，不要单独更新依赖。

### 80. CoFH Core｜热力系列核心

- 固定文件：`cofh_core-1.19.2-10.3.1.48.jar` · 客户端 + 服务端 · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/cofh-core/files/4801049)

热力基础、热力膨胀的公共系统及界面/组件支持。应成套保留，不是独立发电机或可单独替代热力本体的模组。

### 81. libIPN｜物品整理基础库

- 固定文件：`libIPN-forge-1.19-4.0.2.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/libipn/files/5208510)

Inventory Profiles Next 的依赖之一；玩家在 IPN 中设置。与 IPN/Kotlin 保持测试版本，不能因游戏内没有独立按钮而删除。

### 82. Balm｜BlayTheNinth 公共库

- 固定文件：`balm-forge-1.19.2-4.6.0.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/balm/files/4751735)

支持 Crafting Tweaks 等模组的公共基础功能。本包归类为客户端安装；不要单独升级或卸载来处理界面问题。

### 83. Bookshelf｜公共功能库

- 固定文件：`Bookshelf-Forge-1.19.2-16.3.20.jar` · 仅客户端（本包部署） · [固定版本下载页](https://www.curseforge.com/minecraft/mc-mods/bookshelf/files/4556697)

配合 Enchantment Descriptions 等使用的核心支持库。本包归类为客户端；保留版本，普通玩家无单独制作流程。

## 09｜跨模组实战设计与排错

### 推荐基地布局：先做一套真正运转的系统

```text
农田 / 畜牧 ──> 农夫乐事 + Slice & Dice ──> 食堂 / 食物抽屉
矿洞 / 匠魂工具 ──> 原矿缓冲箱 ──> 热力或 Mek 矿物处理 ──> 成品抽屉
水轮 / 蒸汽 ──> Create 工坊 ──> 板材/构件 & 农业运输
                     └──> Crafts & Additions 或 New Age ──> FE 储能
沉浸工程钢厂 ──> 钢材与工程零件 ──> FE 电气设施
IC2 发电 ──> 专用 EU 线路 ──> IC2 工具/机器（与 FE 电网隔离）
批量材料抽屉 ──> AE2 储存总线 ──> ME 仓库 ──> 自动合成 ──> 各工坊
                             └──> CC 电脑 + Advanced Peripherals 监视
```

**设计准则：** 建立缓存箱/抽屉、电能缓冲和手动停机开关。共享接口先试一份物品，再连续一组。不要让同一物品被两个出口同时拉取；AE2 与抽屉优先级、物流的过滤器提前约定。首个项目是将铜/铁/钢等基础材料送入公共仓库，再扩充太空线。

### 常见故障表

| 症状 | 优先检查 |
|---|---|
| 客户端启动失败 | 使用正式 ZIP、Forge 43.5.0、83 个指定 JAR；找 latest.log / crash-reports，不点全部更新 |
| JEI 搜不到某个设备 | 查模组筛选、物品隐藏、依赖；检查是否其实是未安装的附属 |
| 合成出了另一件物品 | Polymorph 选择正确输出；查看 JEI 和统一规则 |
| 连锁挖矿红色 not active | 饥饿、工具、冷却、快捷键、领地权限、选中方块 |
| Create 全线停止 | 检查动力轴/旋向、应力负载、RPM、动力源与热源 |
| FE 机器不加工 | 电源、线缆、储能、红石控制、侧面配置、材料配方、输出堵塞 |
| IC2 机器供电失败 | EU 线路等级、电压、输出朝向、变压器；不要接 FE 线 |
| Mek 物品/气体不进 | 管道类别、Configurator 模式、机器对应输入面、颜色过滤和排空 |
| AE2 有电但终端/设备离线 | 通道、线缆连通、控制器、驱动器/磁盘、能量缓冲 |
| 殖民地迟迟无法建造 | 建筑工、订单、材料、库存、权限、路径、食物 |
| MCA 村庄没人 | 探索新村庄、核对生成配置/已探索区块、村民状态；不要贸然删模组 |
| 旧界面重叠又出现 | 检查 IPN 布局、GUI 缩放与 FTB 图标，先截图，保持正式配置 |
| FPS 低但 TPS 正常 | 客户端图形设置、实体渲染、Embeddium，下一版再评估 Entity Culling |
| 所有人一起卡 | 用 spark/Forge TPS 看服务器负载，减少强加载与高密度自动实体 |

### 多人分工建议

- **机械工程师：** Create、水力、铁路、工艺追加、新时代。
- **冶金与电气工程师：** 沉浸工程、热力、IC2 独立车间、Mekanism。
- **仓储及程序员：** 抽屉、AE2、电脑监控和配方自动化。
- **食品与城镇：** 农夫乐事、Slice & Dice、MineColonies、MCA、建筑装饰。
- **远征队：** 匠魂/拔刀剑、新生魔艺/植物魔法、暮色、地牢、飞行器及 Ad Astra。

先做公共地图、FTB 团队、共享仓库与资源约定。多人每周一起交接一次自动化状态；重大升级先在复制的测试世界验证，服主安排备份、停机和统一客户端发布。

### 当前版本的边界

- 不使用 CurseForge “全部更新”；固定当前 83 个客户端版本及服务端 70 个版本。
- Entity Culling 暂未安装。也没有 Thermal Dynamics、Mekanism Generators、Create 6.x、BuildCraft、额外植物学、OptiFine 等，本指南不把这些当作已安装内容。
- 正式包已验证启动、原存档迁移与普通多人背包界面；未逐项验证所有玩法、所有村民行为、所有特殊机器或长期多人高负载。
- 老服已有部分可选轨道的掉落表等错误日志，分类数量与隔离 R6 一致；若真出现掉落/渲染异常，应记录特定物品、日志与复现条件。
- 游戏内物品提示与 JEI 是本包精确配方的权威来源。外部手册只用于学习机制，不把其他版本的数值、配方、矿物产率等当作本包精确数据。

## 10｜查阅资料

优先使用本机游戏内 Ponder 和 Patchouli 手册。以下是用于补充/交叉核对机制的外部资料，不保证页面每个条目都对应 1.19.2。

- [Create 官方 Wiki](https://github.com/Creators-of-Create/Create/wiki)（旧条目用于理解机械传动思想，具体数值以本版 Ponder 为准）
- [Create: New Age 项目页](https://www.curseforge.com/minecraft/mc-mods/create-new-age)
- [Thermal 官方 1.19.2 模组目录](https://teamcofh.com/mods/1.19/)
- [IC2 Classic 开发者 Wiki](https://github.com/TinyModularThings/IC2Classic/wiki)（历史资料，注意版本差异）
- [Mekanism 官方 Wiki：基础矿物处理](https://wiki.aidancbrady.com/wiki/Tutorials/Basic_Ore_Processing_Setup)（注意原矿形式与当前版本）
- [AE2 官方 1.19.2 入门](https://guide.appliedenergistics.org/1.19.2/getting-started/)
- [AE2 1.19.2 通道说明](https://guide.appliedenergistics.org/1.19.2/features/me-network/channels/)
- [CC:Tweaked 1.19.x 外设 API](https://tweaked.cc/mc-1.19.x/module/peripheral.html)
- [MineColonies 入门](https://minecolonies.com/wiki/tutorials/getting-started/)（现站可能含新版特性，按已安装版确认）
- [Ars Nouveau 项目页](https://www.curseforge.com/minecraft/mc-mods/ars-nouveau)；[Ars 魔源指南](https://ars.guide/book/getting_started/source/)
- [Botania 官方 Lexica](https://botaniamod.net/lexicon.html)（以游戏内版本为准）
- 每个模组条目中的“固定版本下载页”均来自本包清单，供版本核验，不代表建议重装。


## 附录｜全部 83 个模组版本索引

| 序号 | 模组 | 固定 JAR | 安装位置 |
|---:|---|---|---|
| 1 | JEI｜物品与配方查询 | [`jei-1.19.2-forge-11.8.1.1034.jar`](https://www.curseforge.com/minecraft/mc-mods/jei/files/5846858) | 双端 |
| 2 | Just Enough Characters｜拼音搜索 | [`jecharacters-1.19.2-forge-4.5.13.jar`](https://www.curseforge.com/minecraft/mc-mods/just-enough-characters/files/5782908) | 客户端 |
| 3 | JER｜矿物生成与掉落信息 | [`JustEnoughResources-1.19.2-1.2.3.243.jar`](https://www.curseforge.com/minecraft/mc-mods/just-enough-resources-jer/files/4862430) | 客户端 |
| 4 | Jade｜方块与生物探查 | [`Jade-1.19.1-forge-8.9.2.jar`](https://www.curseforge.com/minecraft/mc-mods/jade/files/4914105) | 双端 |
| 5 | Jade Addons｜模组机器探查补充 | [`JadeAddons-1.19.2-forge-3.6.0.jar`](https://www.curseforge.com/minecraft/mc-mods/jade-addons/files/4850581) | 双端 |
| 6 | JourneyMap｜小地图与坐标导航 | [`journeymap-1.19.2-5.9.8-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/journeymap/files/5208387) | 双端 |
| 7 | FTB Ultimine｜连锁挖矿 | [`ftb-ultimine-forge-1902.4.2-build.14.jar`](https://www.curseforge.com/minecraft/mc-mods/ftb-ultimine-forge/files/5670778) | 双端 |
| 8 | Inventory Profiles Next｜背包整理与配置 | [`InventoryProfilesNext-forge-1.19-1.10.18.jar`](https://www.curseforge.com/minecraft/mc-mods/inventory-profiles-next/files/6870339) | 客户端 |
| 9 | Mouse Tweaks｜鼠标快速搬运 | [`MouseTweaks-forge-mc1.19-2.23.jar`](https://www.curseforge.com/minecraft/mc-mods/mouse-tweaks/files/3871353) | 客户端 |
| 10 | Crafting Tweaks｜快速合成 | [`craftingtweaks-forge-1.19.2-15.1.7.jar`](https://www.curseforge.com/minecraft/mc-mods/crafting-tweaks/files/4513858) | 客户端 |
| 11 | Controlling｜按键冲突查找 | [`Controlling-forge-1.19.2-10.0+7.jar`](https://www.curseforge.com/minecraft/mc-mods/controlling/files/4050343) | 客户端 |
| 12 | Neat｜实体血条 | [`Neat-1.19-32.jar`](https://www.curseforge.com/minecraft/mc-mods/neat/files/3878735) | 客户端 |
| 13 | AppleSkin｜饥饿、饱和度与食物效果 | [`appleskin-forge-mc1.19-2.4.2.jar`](https://www.curseforge.com/minecraft/mc-mods/appleskin/files/3872808) | 双端 |
| 14 | Enchantment Descriptions｜附魔解释 | [`EnchantmentDescriptions-Forge-1.19.2-13.0.16.jar`](https://www.curseforge.com/minecraft/mc-mods/enchantment-descriptions/files/4736546) | 客户端 |
| 15 | Polymorph｜相同配方冲突处理 | [`polymorph-forge-0.46.6+1.19.2.jar`](https://www.curseforge.com/minecraft/mc-mods/polymorph/files/5222155) | 双端 |
| 16 | FTB Quests｜任务与协作目标 | [`ftb-quests-forge-1902.5.10-build.497.jar`](https://www.curseforge.com/minecraft/mc-mods/ftb-quests-forge/files/6130546) | 双端 |
| 17 | FTB Teams｜组队与共享 | [`ftb-teams-forge-1902.2.14-build.123.jar`](https://www.curseforge.com/minecraft/mc-mods/ftb-teams-forge/files/4611938) | 双端 |
| 18 | FTB Chunks｜区块领地与加载 | [`ftb-chunks-forge-1902.4.4-build.326.jar`](https://www.curseforge.com/minecraft/mc-mods/ftb-chunks-forge/files/5001266) | 双端 |
| 19 | Curios｜饰品栏 | [`curios-forge-1.19.2-5.1.6.4.jar`](https://www.curseforge.com/minecraft/mc-mods/curios/files/5843737) | 双端 |
| 20 | Patchouli｜游戏内模组手册 | [`Patchouli-1.19.2-77.jar`](https://www.curseforge.com/minecraft/mc-mods/patchouli/files/4031402) | 双端 |
| 21 | Sophisticated Backpacks｜精妙背包 | [`sophisticatedbackpacks-1.19.2-3.20.2.1035.jar`](https://www.curseforge.com/minecraft/mc-mods/sophisticated-backpacks/files/5194759) | 双端 |
| 22 | Storage Drawers｜储物抽屉 | [`StorageDrawers-1.19.2-11.4.1.jar`](https://www.curseforge.com/minecraft/mc-mods/storage-drawers/files/5648923) | 双端 |
| 23 | Farmer's Delight｜农夫乐事 | [`FarmersDelight-1.19.2-1.2.4.jar`](https://www.curseforge.com/minecraft/mc-mods/farmers-delight/files/5051241) | 双端 |
| 24 | Tinkers' Construct｜匠魂 3 | [`TConstruct-1.19.2-3.8.5.58.jar`](https://www.curseforge.com/minecraft/mc-mods/tinkers-construct/files/6044827) | 双端 |
| 25 | Create｜机械动力 0.5.1.i（核心科技） | [`create-1.19.2-0.5.1.i.jar`](https://www.curseforge.com/minecraft/mc-mods/create/files/5797604) | 双端 |
| 26 | Create: Slice & Dice｜机械动力：切配与烹饪自动化 | [`sliceanddice-forge-2.4.0.jar`](https://www.curseforge.com/minecraft/mc-mods/slice-and-dice/files/5736626) | 双端 |
| 27 | Create: Steam ’n’ Rails｜机械动力：蒸汽与铁轨 | [`Steam_Rails-1.6.6+forge-mc1.19.2.jar`](https://www.curseforge.com/minecraft/mc-mods/create-steam-n-rails/files/5798092) | 双端 |
| 28 | Create: Enchantment Industry｜机械动力：附魔工业 | [`create_enchantment_industry-1.19.2-for-create-0.5.1.f-1.2.9.e.jar`](https://www.curseforge.com/minecraft/mc-mods/create-enchantment-industry/files/5342348) | 双端 |
| 29 | Create: Crafts & Additions｜机械动力：工艺与追加 | [`createaddition-1.19.2-1.2.3.jar`](https://www.curseforge.com/minecraft/mc-mods/createaddition/files/5099757) | 双端 |
| 30 | Create: New Age｜机械动力：电气时代 | [`create-new-age-forge-1.19.2-1.1.2.jar`](https://www.curseforge.com/minecraft/mc-mods/create-new-age/files/5080954) | 双端 |
| 31 | Immersive Engineering｜沉浸工程 | [`ImmersiveEngineering-1.19.2-9.2.4-170.jar`](https://www.curseforge.com/minecraft/mc-mods/immersive-engineering/files/5222176) | 双端 |
| 32 | Thermal Foundation｜热力基础 | [`thermal_foundation-1.19.2-10.3.1.57.jar`](https://www.curseforge.com/minecraft/mc-mods/thermal-foundation/files/4782926) | 双端 |
| 33 | Thermal Expansion｜热力膨胀 | [`thermal_expansion-1.19.2-10.3.1.25.jar`](https://www.curseforge.com/minecraft/mc-mods/thermal-expansion/files/4782929) | 双端 |
| 34 | IC2 Classic｜工业时代 2 经典版 | [`IC2Classic-1.19.2-2.1.3.5.jar`](https://www.curseforge.com/minecraft/mc-mods/ic2-classic/files/9532480) | 双端 |
| 35 | Mekanism｜通用机械 | [`Mekanism-1.19.2-10.3.9.13.jar`](https://www.curseforge.com/minecraft/mc-mods/mekanism/files/4644795) | 双端 |
| 36 | Applied Energistics 2｜应用能源 2（ME 系统） | [`appliedenergistics2-forge-12.9.12.jar`](https://www.curseforge.com/minecraft/mc-mods/applied-energistics-2/files/6223556) | 双端 |
| 37 | CC:Tweaked｜计算机（Lua 自动化） | [`cc-tweaked-1.19.2-1.101.4.jar`](https://www.curseforge.com/minecraft/mc-mods/cc-tweaked/files/5005332) | 双端 |
| 38 | Advanced Peripherals｜高级外设 | [`AdvancedPeripherals-1.19.2-0.7.37r.jar`](https://www.curseforge.com/minecraft/mc-mods/advanced-peripherals/files/5788543) | 双端 |
| 39 | Ad Astra｜太空探索 | [`ad_astra-forge-1.19.2-1.12.7.jar`](https://www.curseforge.com/minecraft/mc-mods/ad-astra/files/4643668) | 双端 |
| 40 | Immersive Aircraft｜沉浸式飞行器 | [`immersive_aircraft-0.7.11+1.19.2-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/immersive-aircraft/files/6235341) | 双端 |
| 41 | Botania｜植物魔法 | [`Botania-1.19.2-440.2-FORGE.jar`](https://www.curseforge.com/minecraft/mc-mods/botania/files/5608807) | 双端 |
| 42 | Ars Nouveau｜新生魔艺 | [`ars_nouveau-1.19.2-3.23.0.jar`](https://www.curseforge.com/minecraft/mc-mods/ars-nouveau/files/5171729) | 双端 |
| 43 | SlashBlade｜拔刀剑 | [`SlashBlade-1.19.2-0.0.8.jar`](https://www.curseforge.com/minecraft/mc-mods/slashblade/files/4346941) | 双端 |
| 44 | The Twilight Forest｜暮色森林 | [`twilightforest-1.19.2-4.2.1518-universal.jar`](https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest/files/4389567) | 双端 |
| 45 | Alex's Mobs｜Alex 的生物 | [`alexsmobs-1.21.1.jar`](https://www.curseforge.com/minecraft/mc-mods/alexs-mobs/files/4159154) | 双端 |
| 46 | Nature's Compass｜自然罗盘 | [`NaturesCompass-1.19.2-1.9.7-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/natures-compass/files/3923765) | 双端 |
| 47 | Explorer's Compass｜探险家罗盘 | [`ExplorersCompass-1.19.2-1.2.4-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/explorers-compass/files/3923911) | 双端 |
| 48 | YUNG's Better Dungeons｜更好的地牢 | [`YungsBetterDungeons-1.19.2-Forge-3.2.2.jar`](https://www.curseforge.com/minecraft/mc-mods/yungs-better-dungeons/files/4073204) | 双端 |
| 49 | Lootr｜独立战利品箱 | [`lootr-forge-1.19-0.4.28.74.jar`](https://www.curseforge.com/minecraft/mc-mods/lootr/files/5636718) | 双端 |
| 50 | MineColonies｜模拟殖民地 | [`minecolonies-1.19.2-1.1.628-BETA.jar`](https://www.curseforge.com/minecraft/mc-mods/minecolonies/files/5617587) | 双端 |
| 51 | MCA Reborn｜凡家物语 | [`minecraft-comes-alive-7.5.20+1.19.2-universal.jar`](https://www.curseforge.com/minecraft/mc-mods/minecraft-comes-alive-reborn/files/7707248) | 双端 |
| 52 | Chipped｜装饰方块 | [`chipped-forge-1.19.2-2.1.5.jar`](https://www.curseforge.com/minecraft/mc-mods/chipped/files/4558849) | 双端 |
| 53 | Domum Ornamentum｜殖民地装饰建材 | [`domum_ornamentum-1.19-1.0.146-BETA-universal.jar`](https://www.curseforge.com/minecraft/mc-mods/domum-ornamentum/files/4817362) | 双端 |
| 54 | Almost Unified｜材料统一 | [`almostunified-forge-1.19.2-0.8.2.jar`](https://www.curseforge.com/minecraft/mc-mods/almostunified/files/5739465) | 双端 |
| 55 | KubeJS｜整合包脚本 | [`kubejs-forge-1902.6.2-build.73.jar`](https://www.curseforge.com/minecraft/mc-mods/kubejs/files/5408722) | 双端 |
| 56 | ModernFix｜内存与加载优化 | [`modernfix-forge-5.18.1+mc1.19.2.jar`](https://www.curseforge.com/minecraft/mc-mods/modernfix/files/5803581) | 双端 |
| 57 | FerriteCore｜内存占用优化 | [`ferritecore-5.0.3-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/ferritecore/files/4117906) | 双端 |
| 58 | spark｜性能诊断 | [`spark-1.10.37-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/spark/files/4505309) | 双端 |
| 59 | Chunky｜区块预生成 | [`Chunky-1.3.38.jar`](https://www.curseforge.com/minecraft/mc-mods/chunky-pregenerator-forge/files/3970964) | 双端 |
| 60 | Clumps｜经验球合并优化 | [`Clumps-forge-1.19.2-9.0.0+14.jar`](https://www.curseforge.com/minecraft/mc-mods/clumps/files/4153347) | 双端 |
| 61 | Embeddium｜客户端渲染优化 | [`embeddium-0.3.18.1+mc1.19.2.jar`](https://www.curseforge.com/minecraft/mc-mods/embeddium/files/5539178) | 客户端 |
| 62 | ConnectedTexturesMod (CTM)｜连接纹理 | [`CTM-1.19.2-1.1.6+8.jar`](https://www.curseforge.com/minecraft/mc-mods/ctm/files/4393695) | 客户端 |
| 63 | Kotlin for Forge｜Kotlin 环境 | [`kotlinforforge-3.12.0-all.jar`](https://www.curseforge.com/minecraft/mc-mods/kotlin-for-forge/files/4513187) | 双端 |
| 64 | Botarium｜资源与能量接口 | [`botarium-forge-1.19.2-1.9.2.jar`](https://www.curseforge.com/minecraft/mc-mods/botarium/files/5118248) | 双端 |
| 65 | Structurize｜结构预览与建造 | [`structurize-1.19.2-1.0.689-RELEASE.jar`](https://www.curseforge.com/minecraft/mc-mods/structurize/files/5082612) | 双端 |
| 66 | Multi-Piston｜殖民地配套组件 | [`multipiston-1.19.2-1.2.25-ALPHA.jar`](https://www.curseforge.com/minecraft/mc-mods/multi-piston/files/4372604) | 双端 |
| 67 | Mantle｜匠魂基础库 | [`Mantle-1.19.2-1.10.48.jar`](https://www.curseforge.com/minecraft/mc-mods/mantle/files/6044700) | 双端 |
| 68 | Architectury API｜跨平台接口 | [`architectury-6.6.92-forge.jar`](https://www.curseforge.com/minecraft/mc-mods/architectury-api/files/5137942) | 双端 |
| 69 | Citadel｜生物与动画基础库 | [`citadel-2.1.4-1.19.jar`](https://www.curseforge.com/minecraft/mc-mods/citadel/files/4556677) | 双端 |
| 70 | YUNG's API｜结构生成接口 | [`YungsApi-1.19.2-Forge-3.8.10.jar`](https://www.curseforge.com/minecraft/mc-mods/yungs-api/files/4876062) | 双端 |
| 71 | Resourceful Lib｜公共功能库 | [`resourcefullib-forge-1.19.2-1.1.24.jar`](https://www.curseforge.com/minecraft/mc-mods/resourceful-lib/files/4477753) | 双端 |
| 72 | Resourceful Config｜配置框架 | [`resourcefulconfig-forge-1.19.2-1.0.20.jar`](https://www.curseforge.com/minecraft/mc-mods/resourceful-config/files/4444198) | 双端 |
| 73 | GeckoLib｜实体与物品动画库 | [`geckolib-forge-1.19-3.1.40.jar`](https://www.curseforge.com/minecraft/mc-mods/geckolib/files/4407241) | 双端 |
| 74 | BlockUI｜殖民地界面库 | [`blockui-1.19.2-1.0.140-BETA.jar`](https://www.curseforge.com/minecraft/mc-mods/blockui/files/5064909) | 双端 |
| 75 | Rhino｜脚本运行库 | [`rhino-forge-1902.2.3-build.284.jar`](https://www.curseforge.com/minecraft/mc-mods/rhino/files/4953345) | 双端 |
| 76 | FTB Library｜FTB 系列公共库 | [`ftb-library-forge-1902.4.2-build.701.jar`](https://www.curseforge.com/minecraft/mc-mods/ftb-library-forge/files/8230545) | 双端 |
| 77 | Item Filters｜任务和物品过滤支持 | [`item-filters-forge-1902.2.9-build.51.jar`](https://www.curseforge.com/minecraft/mc-mods/item-filters/files/4553326) | 双端 |
| 78 | Sophisticated Core｜精妙系列核心库 | [`sophisticatedcore-1.19.2-0.6.4.730.jar`](https://www.curseforge.com/minecraft/mc-mods/sophisticated-core/files/5870031) | 双端 |
| 79 | Carbon Config｜配置支持库 | [`CarbonConfig-1.19.2-2.0.2.jar`](https://www.curseforge.com/minecraft/mc-mods/carbon-config/files/8018088) | 双端 |
| 80 | CoFH Core｜热力系列核心 | [`cofh_core-1.19.2-10.3.1.48.jar`](https://www.curseforge.com/minecraft/mc-mods/cofh-core/files/4801049) | 双端 |
| 81 | libIPN｜物品整理基础库 | [`libIPN-forge-1.19-4.0.2.jar`](https://www.curseforge.com/minecraft/mc-mods/libipn/files/5208510) | 客户端 |
| 82 | Balm｜BlayTheNinth 公共库 | [`balm-forge-1.19.2-4.6.0.jar`](https://www.curseforge.com/minecraft/mc-mods/balm/files/4751735) | 客户端 |
| 83 | Bookshelf｜公共功能库 | [`Bookshelf-Forge-1.19.2-16.3.20.jar`](https://www.curseforge.com/minecraft/mc-mods/bookshelf/files/4556697) | 客户端 |
