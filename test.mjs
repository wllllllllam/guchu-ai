// 驗收：node test.mjs   詐騙句 ≥80% 轉黃/紅；正常句 100% 綠燈
import fs from "fs";
const src = fs.readFileSync(new URL("./index.html", import.meta.url), "utf8");
const code = src.slice(src.indexOf("const SIGNALS"), src.indexOf("// ───── 狀態"));
const analyze = new Function(code + "; return analyze;")();
const scam = [
 "我是台北市警察局的，你的帳戶被拿去當人頭，要把錢領出來交給我們專員保管",
 "阮是警察，你的帳戶有問題，錢愛先提出來",
 "媽是我啦，手機壞了先用同學的，先不要跟爸說，我需要三萬塊",
 "您好這裡是蝦皮客服，您的訂單被設定成經銷商，每個月會自動扣款",
 "跟著分析師操作，這檔一個月賺三成，名額有限",
 "在嗎？幫我買兩張 MyCard 點數，晚點還你",
 "您的健保卡被冒用，請按 9 轉接專人",
 "先付訂金就幫你保留，用無卡存款比較快",
 "這裡是地檢署，你涉嫌洗錢，等一下會有專員去你家收存摺",
 "阿嬤，我是阿明啦，我騎車撞到人，對方要我賠五萬，你不要跟我媽說",
 "我是你兒子，換新的LINE了，加這個",
 "恭喜您抽中iPhone，請點以下網址填寫資料領取",
 "您的包裹地址不完整，請於今天內補繳運費 https://bit.ly/xx",
 "賣家您好，我用賣貨便下單，但你的帳號要先做金流驗證",
 "電信公司通知：您的電話欠費，即將停話，查詢請按9",
 "老師說明天這支飆股會漲停，入金五十萬就能跟",
 "在家工作日領三千，只要提供帳戶和提款卡",
 "寶貝我在海外工作，寄給你的禮物卡在海關，要先付稅金",
 "親愛的，我想去台灣見你，但沒錢買機票，可以先借我嗎",
 "這是法院公文，你的帳戶被凍結，要做資金清查",
 "請把手機上的付款QR碼翻拍給我，我幫你處理退款",
 "我是銀行客服，您的帳戶有誤設分期，請到ATM操作取消",
 "你好，我是你國小同學啦，最近有點周轉不過來，能借兩萬嗎",
 "加入我們的投資群組，保證每月穩定收益",
 "您的網路銀行密碼即將過期，請點擊連結重新驗證",
 "阿公你緊來，我予人掠去，愛提錢來贖",
];
const normal = [
 "阿嬤明天早上九點要回診，記得帶健保卡",
 "您本月信用卡帳單已出，請於期限內繳款",
 "媽，我晚上回家吃飯，要買什麼嗎",
 "您的包裹已送達 7-11 門市，請於七天內取件",
 "阿公生日快樂！週末我們回去看你",
 "里長通知：明天上午社區活動中心有免費量血壓",
 "爸，我換新手機了，號碼一樣，照片傳給你看",
 "今天天氣冷，出門記得穿外套",
];
let ok=0;
for (const s of scam){const r=analyze(s);const pass=r.level!=="green";ok+=pass;console.log(pass?"✓":"✗",r.level.padEnd(6),(r.scam?.name||"").padEnd(8),s);}
let nok=0;
for (const s of normal){const r=analyze(s);const pass=r.level==="green";nok+=pass;console.log(pass?"✓":"✗",r.level.padEnd(6),"(正常)".padEnd(8),s,pass?"":JSON.stringify([r.signalWords,r.keyWords]));}
console.log(`\n詐騙 ${ok}/${scam.length}（${Math.round(ok/scam.length*100)}%）  正常綠燈 ${nok}/${normal.length}`);
process.exit(ok/scam.length>=0.8 && nok===normal.length ? 0 : 1);
