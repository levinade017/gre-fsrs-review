/**
 * init-cron.js - 初始化定时任务
 * 
 * 当学生首次使用Skill时，解析学生回复的时间，
 * 自动创建cron定时任务
 * 
 * 使用方法: node init-cron.js <时间> [channel] [target]
 * 
 * 示例:
 *   node init-cron.js 20:30 yach user:yach098578
 *   node init-cron.js 21:00
 */

const fs = require('fs');
const path = require('path');

// 解析时间字符串
function parseTime(timeStr) {
  // 支持格式: 20:30, 20:30:00, 2030, 8:30pm, 8:30pm, 20:30
  const normalized = timeStr.toLowerCase().trim();
  
  // 12小时制转换
  let hour, minute;
  if (normalized.includes('pm') && !normalized.includes('12pm')) {
    const match = normalized.match(/(\d{1,2}):?(\d{2})?\s*pm/);
    if (match) {
      hour = parseInt(match[1]) + 12;
      minute = match[2] ? parseInt(match[2]) : 0;
    }
  } else if (normalized.includes('am') || normalized.includes('12pm')) {
    const match = normalized.match(/(\d{1,2}):?(\d{2})?\s*am/);
    if (match) {
      hour = parseInt(match[1]);
      if (normalized.includes('12am')) hour = 0;
      minute = match[2] ? parseInt(match[2]) : 0;
    }
  } else {
    // 24小时制
    const match = normalized.match(/^(\d{1,2}):?(\d{2})?$/);
    if (match) {
      hour = parseInt(match[1]);
      minute = match[2] ? parseInt(match[2]) : 0;
    }
  }
  
  if (hour === undefined || hour > 23 || minute > 59) {
    return null;
  }
  
  return { hour, minute };
}

// 生成cron表达式
function generateCron(hour, minute) {
  return `${minute} ${hour} * * *`;
}

// 创建cron任务配置
function createCronJob(hour, minute, channel = 'yach', target = null) {
  const cronExpr = generateCron(hour, minute);
  
  return {
    name: "gre-daily-review",
    description: `GRE每日抗遗忘复习抽查 - 每天${hour}:${String(minute).padStart(2, '0')}`,
    schedule: {
      kind: "cron",
      expr: cronExpr,
      tz: "Asia/Shanghai"
    },
    payload: {
      kind: "agentTurn",
      message: "执行GRE每日抗遗忘复习抽查任务：\n1. 从学而思网站获取今日复习数据（单词+错题）\n2. 按FSRS算法筛选需要复习的内容\n3. 在群里发送复习提醒和抽查题目\n4. 等待用户回答，记录结果\n5. 更新FSRS复习间隔",
      model: "minimax-cn/MiniMax-M2.5",
      thinking: "high"
    },
    delivery: {
      mode: "announce",
      channel: channel,
      target: target
    },
    sessionTarget: "isolated",
    enabled: true,
    timeoutSeconds: 600
  };
}

// 生成初始化提示
function generateInitPrompt(hour, minute) {
  return `
🎉 每日复习时间已设置！

每天 **${hour}:${String(minute).padStart(2, '0')}** 我会准时抽查你的单词和错题～

📚 复习内容：
- GRE3000词每日背诵
- TC填空错题
- 阅读理解错题

💡 小提示：可以说「抽查」「复习」「抗遗忘」随时手动启动复习

修改时间 → 说「设置时间」
  `.trim();
}

// 主函数
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    console.log(`
GRE FSRS 初始化脚本

用法:
  node init-cron.js <时间> [channel] [target]

参数:
  <时间>     - 每日抽查时间 (如: 20:30, 21:00, 8:30pm)
  [channel] - 发送渠道 (默认: yach)
  [target]  - 发送目标 (可选，如: user:xxx)

示例:
  node init-cron.js 20:30
  node init-cron.js 21:00 yach user:yach098578
  node init-cron.js 8:30pm
`);
    process.exit(0);
  }
  
  const timeStr = args[0];
  const channel = args[1] || 'yach';
  const target = args[2] || null;
  
  const time = parseTime(timeStr);
  if (!time) {
    console.error('❌ 时间格式错误，请使用 HH:MM 格式（如 20:30）');
    process.exit(1);
  }
  
  console.log(`✅ 解析时间: ${time.hour}:${String(time.minute).padStart(2, '0')}`);
  
  const cronJob = createCronJob(time.hour, time.minute, channel, target);
  const cronExpr = generateCron(time.hour, time.minute);
  
  console.log(`✅ Cron表达式: ${cronExpr}`);
  console.log(`\n📋 任务配置:`);
  console.log(JSON.stringify(cronJob, null, 2));
  
  // 保存到文件
  const outputPath = path.join(__dirname, 'cron', 'daily-review.json');
  fs.writeFileSync(outputPath, JSON.stringify(cronJob, null, 2));
  console.log(`\n✅ 已保存到: ${outputPath}`);
  
  // 输出提示
  console.log(`\n${generateInitPrompt(time.hour, time.minute)}`);
}

module.exports = { parseTime, generateCron, createCronJob, generateInitPrompt };

if (require.main === module) {
  main();
}
