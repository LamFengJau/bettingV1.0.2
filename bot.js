

  const mineflayer = require('mineflayer')
  const crypto = require('crypto')
  const prompt = require('prompt-sync')();
  const fs = require('fs');
  console.log("此bot為LFY(作者暱稱)版權所有，為一人之創作，請勿做任何違法破解行為，否則侵權必究");
  console.log("版本號:1.0.1-stable，對賭廢土伺服器專用版本(2023.09.30 - released)");
  let acc = prompt("輸入你的Microsoft帳號(此僅用於做登入驗證，絕無任何回傳帳密之指令): ");
  let pwd = prompt("輸入你的Microsoft密碼(此僅用於做登入驗證，絕無任何回傳帳密之指令): ");
  let ancontentValue = "";
  const bot = mineflayer.createBot({
    host: 'jp.mcfallout.net', // minecraft server ip
    username: acc, //s6025076117@gmail.com// username or email, switch if you want to change accounts
    auth: 'microsoft', // for offline mode servers, you can set this to 'offline'
    port: 25565,                // only set if you need a port that isn't 25565
    version: '1.20.1',             // only set if you need a specific version or snapshot (ie: "1.8.9" or "1.16.5"), otherwise it's set automatically
    password: pwd   //s59275927     // set if you want to use password-based auth (may be unreliable). If specified, the `username` must be an email
  })
  function triggerTargetBlock() {
    const targetBlockPos = bot.entity.position.offset(0, 2, -1).floored(); // 计算目标方块的位置，向北1格，向上2格
    const targetBlock = bot.blockAt(targetBlockPos);
    if (targetBlock) {
      // 触发目标方块
      bot.activateBlock(targetBlock);
    } else {
      console.log('未找到目標方塊，請將機器人位置擺好');
    }
  }

  function distance(pos1, pos2) {
    return Math.sqrt(Math.pow(pos1.x - pos2.x, 2) + Math.pow(pos1.z - pos2.z, 2));
    
  }

  fs.readFile('announcement.json', 'utf8', (err, data) => {
    if (err) {
      console.error('讀取檔案時發生錯誤:', err);
      return;
    }
    try {
      // 解析 JSON 字串為 JavaScript 物件
      const jsonData = JSON.parse(data);
      ancontentValue = jsonData.ancontent;
    } catch (error) {
      console.error('解析 JSON 時發生錯誤:', error);
    }
  });
  let joinedAlphanumeric = '';
  let alphanumericMatch = '';
  let suffix = '';
  let moneyMatch = '';
  let money = '';
  let moneyint = '';
  let moneyprevious = '';
  function announce() {
    bot.chat(ancontentValue)
  }
  
  // 設定每隔 10 秒執行一次 myAction
  setInterval(announce, 10000);
  bot.on('message', (message) => {
    const messageText = message.toString();
    console.log(messageText);
    const prefix = '[系統] 您收到了 ';
    if (messageText.startsWith(prefix) && messageText.length > prefix.length) {
      suffix = messageText.slice(prefix.length);
      alphanumericMatch = suffix.match(/^[a-zA-Z0-9_]*/);
      moneyMatch = messageText.match(/轉帳的\s*([\d,]+)/g);
      if (moneyMatch) {
        // Concatenate all matched numbers
        for (let i = 0; i < moneyMatch.length; i++) {
          money += moneyMatch[i].replace(/[^\d]/g, '');
        }
        console.log(money);
      }
      moneyprevious = money;
      setTimeout(function() {
        triggerTargetBlock();
      }, 1); // 1500毫秒（即1.5秒）后执行 triggerTargetBlock()
      
      if (alphanumericMatch) {
        joinedAlphanumeric = alphanumericMatch[0];
    }
      return suffix , alphanumericMatch,moneyMatch,money,moneyprevious;
    }

    if (messageText.startsWith('[區域]') && messageText.includes('黑色羊毛')){
      setTimeout(() => {

        if (moneyprevious>5000000){
          bot.chat('你不能下注超過500萬元(不含)');
          bot.chat('/pay ' + joinedAlphanumeric + ' '+ money );
          moneyMatch = '';
          money = '';
          moneyint = '';
          moneyprevious = '';
        }
        else {
          bot.chat('很遺憾 '+ joinedAlphanumeric+ ' 損失了'+moneyprevious+'元');
          moneyMatch = '';
          money = '';
          moneyint = '';
          moneyprevious = '';
        }
  
      }, 1);
    
    
  }
    if (messageText.startsWith('[區域]') && messageText.includes('白色羊毛'))
    setTimeout(() => {
      console.log("玩家獲勝");
      moneyprevious = money;
      if (moneyprevious>5000000){
        bot.chat('你不能下注超過500萬元(不含)');
        bot.chat('/pay ' + joinedAlphanumeric + ' '+ money );
        moneyMatch = '';
        money = '';
        moneyint = '';
        moneyprevious = '';
      }
      else {
        money = money*1.85
        moneyint = parseInt(money);
        money= moneyint;
        bot.chat('恭喜 '+ joinedAlphanumeric+ ' 下注'+moneyprevious+'元 獲得 ' +money +' 元(含本金)');
        bot.chat('/pay ' + joinedAlphanumeric + ' '+ money );
        moneyMatch = '';
        money = '';
        moneyint = '';
        moneyprevious = '';
      }

    }, 1);
    
  

  });
  
  
  
  
  // Log errors and kick reasons:
  bot.on('kicked', console.log)
  bot.on('error', console.log)