---
title: Minecraft 四人模组服搭建指南
description: 从 macOS 上传工业文明生存整合包，在 Ubuntu 24.04 部署 Forge 1.19.2，配置 NAT 和白名单，完成联机、备份与换图。
date: 2026-12-23
category: 服务器指南
tags: [Minecraft, Forge, Linux, 游戏服务器, 机械动力]
publication: published
draft: false
---

# Minecraft 四人模组服搭建指南

> 本文记录 IndustrialSurvival 0.1.1-alpha 的部署过程，后续版本的模组清单和启动方式可能不同。

**环境**　Mac 客户端 · Ubuntu 24.04 云主机（4 核 / 16 GB / 50 GB）· 共享公网 IP

**版本**　工业文明生存 0.1.1-alpha · Minecraft Java 1.19.2 · Forge 43.5.0 · JDK 17

本文使用整合包自带的 `ServerSetup.java` 和 `start.sh`。首次部署完成第 1～7 步即可联机。已有服务器可直接看第 8 步备份和第 9 步换图。

**主要模组**　机械动力及铁路扩展负责生产运输，IC2、沉浸工程和通用机械负责工业加工，AE2 管理仓储。探索内容包括暮色森林和 Ad Astra。[查看全部 59 项](#模组清单)

## 01 配置端口映射

在芯创云实例的网络页面，确认 SSH 和游戏各有一条 TCP 映射。下图以两个虚构的外部端口为例。

![Mac 通过公网端口 31022 连接 SSH 22，玩家通过公网端口 31080 连接游戏服 25565](/images/minecraft-nat.svg)

- 服主登录用 SSH 外部端口，玩家连接用游戏外部端口。
- `server.properties` 填虚拟机内部的游戏端口。下文按 25565 配置。
- 如果云平台另有防火墙，检查游戏端口对应的入站规则。

## 02 准备整合包

1. 在 Mac 的 [CurseForge](https://www.curseforge.com/download/app) 中进入 Minecraft → Import → Import Profile .zip，直接导入 `IndustrialSurvival-0.1.1-alpha-client.zip`。
2. 等模组下载完成，启动到主菜单，确认版本后退出。
3. 解压 `IndustrialSurvival-0.1.1-alpha-server.zip` 到「下载」目录。
4. 在 CurseForge 实例菜单选择 Open Folder，将整个 `mods` 文件夹复制到服务端包的 **外层**，与 `ServerSetup.java` 同级。

在 **Mac 终端** 检查文件。后续本地命令沿用这个窗口的变量。

```bash
cd "$HOME/Downloads"
pack=IndustrialSurvival-0.1.1-alpha-server
ls "$pack"/{start.sh,ServerSetup.java,mods.lock.tsv,server/server.properties}
find "$pack/mods" -type f -name '*.jar' | wc -l
```

本版外层应有 **59** 个模组。安装助手会排除客户端专用的 CTM，处理拔刀剑的兼容问题，再将 **58** 个模组放入 `server/mods/`。

## 03 上传到云主机

在 **Mac 终端** 替换登录用户名、主机名和 SSH 外部端口。首次连接先核对主机指纹，确认远端家目录没有同名旧服。

```bash
remote=mc@play.example.com
sshport=31022
ssh -p "$sshport" "$remote" 'pwd; ls'
```

确认目录后上传，再登录。注意 SCP 用大写 `-P`，SSH 用小写 `-p`。

```bash
scp -P "$sshport" -r "$pack" "$remote:."
ssh -p "$sshport" "$remote"
```

## 04 安装 Java 和 Forge

在 **Ubuntu 终端** 执行。建议用普通用户运行游戏，仅安装系统软件时使用 sudo。

```bash
sudo apt update
sudo apt install openjdk-17-jdk-headless tmux nano
java -version
javac -version
```

确认两项主版本均为 **17**，再从整合包外层启动安装助手。

```bash
cd ~/IndustrialSurvival-0.1.1-alpha-server
sh start.sh
```

首次运行会校验模组、安装 Forge 并下载依赖。进程退出后检查以下文件。

```bash
ls server/eula.txt server/run.sh
find server/mods -type f -name '*.jar' | wc -l
```

阅读 [Minecraft EULA](https://www.minecraft.net/en-us/eula)。同意后执行 `nano server/eula.txt`，将 `eula=false` 改为 `eula=true`。按 Ctrl+O、回车保存，再按 Ctrl+X 退出。

## 05 配置世界

执行 `nano server/server.properties`，逐项修改原文件。下面直接使用本次最终选定的世界和种子。

```properties
server-ip=
server-port=25565
online-mode=true
white-list=true
max-players=4
gamemode=survival
difficulty=normal
level-type=minecraft:normal
level-name=world2
level-seed=-823635826669272092
view-distance=8
simulation-distance=6
```

- `server-ip` 留空。共享公网 IP 由 NAT 网关持有。
- `max-players=4` 是四人服建议值，本次实机上限为 20。
- 随机开局可留空 `level-seed`。已有世界改种子不会重生成地形。
- 内存参数在 `server/user_jvm_args.txt`，给系统和 Java 堆外内存留出余量。

如果已启用 UFW 且尚未放行游戏端口，执行 `sudo ufw allow 25565/tcp`。用 `sudo ufw status` 查看状态。

## 06 后台启动

先用 `tmux ls` 和 `ss -lnt | grep ':25565'` 排除重复启动。在 **Ubuntu 终端** 执行以下命令。

```bash
cd ~/IndustrialSurvival-0.1.1-alpha-server
tmux new -d -s industrial sh start.sh
tmux attach -t industrial
```

等待 `Preparing spawn area` 完成并出现 `Done`。本次新世界加载约 161 秒。进入 **游戏控制台** 后输入以下命令，不加斜杠。

```text
list
seed
```

确认能返回在线人数和预期种子。按 **Ctrl+B，松开，再按 D**，保留后台进程并返回 Ubuntu 终端。

```bash
ss -lnt | grep ':25565'
tail -n 20 server/logs/latest.log
```

看到 `*:25565` 表明服务器已监听内部端口。tmux 支持断开 SSH 后继续运行，主机重启后需重新开服。

## 07 添加白名单并联机

1. 在 Ubuntu 执行 `tmux attach -t industrial`。
2. 在游戏控制台逐个添加玩家，包括服主。将示例名字替换为 Java 版角色名。

```text
whitelist on
whitelist add Steve
whitelist add Alex
whitelist list
```

3. 朋友按第 2 步导入同版客户端即可，无需下载服务端或复制模组。
4. 在「多人游戏 → 添加服务器」填写实际公网地址和游戏外部端口，例如 `play.example.com:31080`。
5. 从外网加入，放置方块，退出并重连。正式开荒前再正常重启一次，检查建筑和背包是否保留。

本次旧世界已成功进服。新世界已验证启动、种子和群系查询，尚未测试四人同时在线。

## 08 停服与备份

在 **游戏控制台** 输入 `list`，确认无人在线后输入 `stop`。等待所有维度保存完成、Java 进程退出。回到 **Ubuntu 终端** 备份整套服务端。

```bash
cd "$HOME"
pack=IndustrialSurvival-0.1.1-alpha-server
du -sh "$pack"
df -h .
```

确认空间足够后执行以下命令。

```bash
mkdir -p mc-backups
archive="mc-backups/industrial-$(date +%Y%m%d-%H%M%S).tgz"
tar -czf "$archive" "$pack" &&
  tar -tzf "$archive" >/dev/null &&
  sha256sum "$archive"
```

回到 **Mac 终端**，将文件名换成上一步输出的实际名称。

```bash
file=industrial-20261223-210000.tgz
scp -P "$sshport" "$remote:mc-backups/$file" .
shasum -a 256 "$file"
```

两端摘要应一致。恢复时解压到空目录，核对 `level-name` 和对应的 `level.dat`，在原服停机时试启动副本。

## 09 更换地图（可选）

已在第 5 步创建 `world2` 的新服可跳过。下面复现本次从 `world` 切换到 `world2` 的操作。

1. 按第 8 步停服备份。在 Ubuntu 进入内层目录，确认旧存档存在、目标目录尚不存在。

```bash
cd ~/IndustrialSurvival-0.1.1-alpha-server/server
grep '^level-' server.properties
ls -ld world/level.dat world2
```

2. 如果 `world2` 已存在，另选新名称。保存配置副本后编辑原文件。

```bash
cp -n server.properties server.properties.preseed
nano server.properties
```

3. 只修改两行，保留种子前的负号。

```properties
level-name=world2
level-seed=-823635826669272092
```

4. 用 `diff -u server.properties.preseed server.properties` 核对改动，按第 6 步从外层启动。
5. 确认日志显示 `Preparing level "world2"`，控制台 `seed` 返回预期值，内层目录出现 `world2/level.dat`。

本次换图时已装好 Forge，实际从内层用 `tmux new -d -s industrial bash run.sh nogui` 启动。这会跳过整合包检查，首次部署和更新仍用外层脚本。两种方式只选一种。

**回退条件**　旧世界目录仍在时，停服并恢复旧配置即可。本次验证后已删除旧世界，未保留地图备份。仅凭 `server.properties.preseed` 无法恢复建筑和背包。

## 10 验证地形

在游戏控制台逐条执行下表命令。坐标按 X、Z 排列，距离从控制台定位起点计算。

| 命令 | 坐标 | 方向与距离 |
| --- | --- | --- |
| `locate biome jungle` | −864，−752 | 西北 1154 格 |
| `locate biome snowy_taiga` | 1152，752 | 东南 1377 格 |
| `locate biome snowy_plains` | 1088，1360 | 东南 1725 格 |
| `locate biome snowy_slopes` | 1600，880 | 东南 1831 格 |

## 故障速查

| 现象 | 先检查 |
| --- | --- |
| 首次启动后退出 | 是否生成 `server/eula.txt`，Java 与 javac 是否均为 17 |
| 模组校验失败 | 客户端版本、外层 mods、锁定清单是否一致 |
| Linux 命令提示未知 | 当前是否在游戏控制台，先分离 tmux |
| 外网超时 | 依次检查内部监听、主机防火墙、TCP 映射、玩家填写的外部端口 |
| 能看见服务器但进不去 | 角色名、白名单、正版登录及 Forge 模组版本 |
| 换图后仍是原世界 | 检查启动目录、`level-name` 和加载日志 |

## 模组清单

按本版客户端 `manifest.json` 与服务端 `mods.lock.tsv` 的项目和文件编号核对，**两端共有 58 项，另有 1 项仅客户端使用**。点击名称可查看整合包锁定的 CurseForge 文件。正常安装只需按第 2 步导入整合包。

### 机械动力与扩展（6）

| 模组 | 用途 |
| --- | --- |
| [Create](https://www.curseforge.com/minecraft/mc-mods/create/files/5797604) | 机械动力，水车、传动与流水线 |
| [Create: Steam 'n' Rails](https://www.curseforge.com/minecraft/mc-mods/create-steam-n-rails/files/5798092) | 铁路扩展，轨道与列车设施 |
| [Create Crafts & Additions](https://www.curseforge.com/minecraft/mc-mods/createaddition/files/5099757) | 电机、交流发电机与轧机 |
| [Create: New Age](https://www.curseforge.com/minecraft/mc-mods/create-new-age/files/5080954) | 电磁线圈与发电设备 |
| [Create: Enchantment Industry](https://www.curseforge.com/minecraft/mc-mods/create-enchantment-industry/files/5342348) | 经验液化与自动附魔 |
| [Create Slice & Dice](https://www.curseforge.com/minecraft/mc-mods/slice-and-dice/files/5736626) | 自动切菜与烹饪 |

### 工业、电力与计算机（6）

| 模组 | 用途 |
| --- | --- |
| [IC2 Classic](https://www.curseforge.com/minecraft/mc-mods/ic2-classic/files/9532480) | 经典工业，电路与机器加工 |
| [Immersive Engineering](https://www.curseforge.com/minecraft/mc-mods/immersive-engineering/files/5222176) | 沉浸工程，多方块机器和输电线 |
| [Mekanism](https://www.curseforge.com/minecraft/mc-mods/mekanism/files/4644795) | 通用机械，矿物处理与化工 |
| [Applied Energistics 2](https://www.curseforge.com/minecraft/mc-mods/applied-energistics-2/files/6223556) | AE2 网络存储与自动合成 |
| [CC: Tweaked](https://www.curseforge.com/minecraft/mc-mods/cc-tweaked/files/5005332) | 可编程计算机与海龟 |
| [Advanced Peripherals](https://www.curseforge.com/minecraft/mc-mods/advanced-peripherals/files/5788543) | 为 CC 计算机扩展外设 |

### 建造、村庄与农业（6）

| 模组 | 用途 |
| --- | --- |
| [MCA Reborn](https://www.curseforge.com/minecraft/mc-mods/minecraft-comes-alive-reborn/files/7707248) | 村民互动与家庭系统 |
| [MineColonies](https://www.curseforge.com/minecraft/mc-mods/minecolonies/files/5617587) | 模拟殖民地，居民分工与城镇建设 |
| [Farmer's Delight](https://www.curseforge.com/minecraft/mc-mods/farmers-delight/files/5051241) | 农夫乐事，作物与料理 |
| [Chipped](https://www.curseforge.com/minecraft/mc-mods/chipped/files/4558849) | 装饰方块变体 |
| [Domum Ornamentum](https://www.curseforge.com/minecraft/mc-mods/domum-ornamentum/files/4817362) | 建筑材质组合与装饰构件 |
| [Multi-Piston](https://www.curseforge.com/minecraft/mc-mods/multi-piston/files/4372604) | 多方块推动装置 |

### 装备、魔法与探索（9）

| 模组 | 用途 |
| --- | --- |
| [Tinkers' Construct](https://www.curseforge.com/minecraft/mc-mods/tinkers-construct/files/6044827) | 匠魂，熔炼与工具组装 |
| [SlashBlade](https://www.curseforge.com/minecraft/mc-mods/slashblade/files/4346941) | 拔刀剑，刀剑与连招 |
| [Botania](https://www.curseforge.com/minecraft/mc-mods/botania/files/5608807) | 植物魔法，产能花与魔力传输 |
| [Ars Nouveau](https://www.curseforge.com/minecraft/mc-mods/ars-nouveau/files/5171729) | 新生魔艺，自定义法术 |
| [The Twilight Forest](https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest/files/4389567) | 暮色森林维度与首领 |
| [Ad Astra](https://www.curseforge.com/minecraft/mc-mods/ad-astra/files/4643668) | 火箭与星球探索 |
| [Immersive Aircraft](https://www.curseforge.com/minecraft/mc-mods/immersive-aircraft/files/6235341) | 可驾驶的飞行器 |
| [Alex's Mobs](https://www.curseforge.com/minecraft/mc-mods/alexs-mobs/files/4159154) | 新增动物与生物 |
| [YUNG's Better Dungeons](https://www.curseforge.com/minecraft/mc-mods/yungs-better-dungeons/files/4073204) | 扩展地下城结构 |

### 地图、仓储与多人协作（8）

| 模组 | 用途 |
| --- | --- |
| [Just Enough Items](https://www.curseforge.com/minecraft/mc-mods/jei/files/5846858) | JEI，查询配方和用途 |
| [Jade](https://www.curseforge.com/minecraft/mc-mods/jade/files/4914105) | 显示准星所指方块与实体信息 |
| [JourneyMap](https://www.curseforge.com/minecraft/mc-mods/journeymap/files/5208387) | 旅行地图与路径点 |
| [Sophisticated Backpacks](https://www.curseforge.com/minecraft/mc-mods/sophisticated-backpacks/files/5194759) | 可升级背包 |
| [Storage Drawers](https://www.curseforge.com/minecraft/mc-mods/storage-drawers/files/5648923) | 储物抽屉 |
| [FTB Quests](https://www.curseforge.com/minecraft/mc-mods/ftb-quests-forge/files/6130546) | 任务书与进度 |
| [FTB Chunks](https://www.curseforge.com/minecraft/mc-mods/ftb-chunks-forge/files/5001266) | 区块认领和地图管理 |
| [FTB Teams](https://www.curseforge.com/minecraft/mc-mods/ftb-teams-forge/files/4611938) | 组队与共享权限 |

### 配方、性能与诊断（5）

| 模组 | 用途 |
| --- | --- |
| [Almost Unified](https://www.curseforge.com/minecraft/mc-mods/almostunified/files/5739465) | 统一同类材料的配方输出 |
| [KubeJS](https://www.curseforge.com/minecraft/mc-mods/kubejs/files/5408722) | 整合包脚本与配方修改 |
| [ModernFix](https://www.curseforge.com/minecraft/mc-mods/modernfix/files/5803581) | 加载优化与兼容修复 |
| [FerriteCore](https://www.curseforge.com/minecraft/mc-mods/ferritecore/files/4117906) | 降低内存占用 |
| [spark](https://www.curseforge.com/minecraft/mc-mods/spark/files/4505309) | 分析服务器性能与卡顿 |

### 前置库与运行依赖（18）

| 模组 | 用途 |
| --- | --- |
| [Kotlin for Forge](https://www.curseforge.com/minecraft/mc-mods/kotlin-for-forge/files/4513187) | Kotlin 运行支持 |
| [Botarium](https://www.curseforge.com/minecraft/mc-mods/botarium/files/5118248) | 跨平台资源与能量接口 |
| [Structurize](https://www.curseforge.com/minecraft/mc-mods/structurize/files/5082612) | 结构蓝图与建筑放置 |
| [Mantle](https://www.curseforge.com/minecraft/mc-mods/mantle/files/6044700) | 匠魂基础库 |
| [Architectury API](https://www.curseforge.com/minecraft/mc-mods/architectury-api/files/5137942) | 跨加载器接口 |
| [Patchouli](https://www.curseforge.com/minecraft/mc-mods/patchouli/files/4031402) | 游戏内手册 |
| [Curios API](https://www.curseforge.com/minecraft/mc-mods/curios/files/5843737) | 饰品栏接口 |
| [Citadel](https://www.curseforge.com/minecraft/mc-mods/citadel/files/4556677) | 生物模型与动画支持 |
| [YUNG's API](https://www.curseforge.com/minecraft/mc-mods/yungs-api/files/4876062) | YUNG 系列结构生成库 |
| [Resourceful Lib](https://www.curseforge.com/minecraft/mc-mods/resourceful-lib/files/4477753) | 通用开发库 |
| [Resourceful Config](https://www.curseforge.com/minecraft/mc-mods/resourceful-config/files/4444198) | 配置管理 |
| [GeckoLib](https://www.curseforge.com/minecraft/mc-mods/geckolib/files/4407241) | 模型动画引擎 |
| [BlockUI](https://www.curseforge.com/minecraft/mc-mods/blockui/files/5064909) | 界面组件 |
| [Rhino](https://www.curseforge.com/minecraft/mc-mods/rhino/files/4953345) | JavaScript 脚本引擎 |
| [FTB Library](https://www.curseforge.com/minecraft/mc-mods/ftb-library-forge/files/8230545) | FTB 系列基础库 |
| [Item Filters](https://www.curseforge.com/minecraft/mc-mods/item-filters/files/4553326) | 物品过滤条件 |
| [Sophisticated Core](https://www.curseforge.com/minecraft/mc-mods/sophisticated-core/files/5870031) | 背包与升级组件基础库 |
| [Carbon Config](https://www.curseforge.com/minecraft/mc-mods/carbon-config/files/8018088) | 配置文件支持 |

### 仅客户端（1）

| 模组 | 用途 |
| --- | --- |
| [ConnectedTexturesMod](https://www.curseforge.com/minecraft/mc-mods/ctm/files/4393695) | CTM，连接纹理渲染，服务端跳过 |
