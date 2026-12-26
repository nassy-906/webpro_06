"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win ) || 0;
  let total = Number( req.query.total ) || 0;
  
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  
  // 勝敗の判定
  if (hand === cpu) {
    judgement = 'あいこ';
  } else if (
    (hand === 'グー' && cpu === 'チョキ') ||
    (hand === 'チョキ' && cpu === 'パー') ||
    (hand === 'パー' && cpu === 'グー')
  ) {
    judgement = '勝ち';
    win += 1;
  } else {
    judgement = '負け';
  }
  
  total += 1;
  
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  };
  
  res.render( 'janken2', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let j1league = [
  { id: 1, code: "KAS", name: "鹿島アントラーズ", stadium: "メルカリスタジアム（茨城県）", place: "優勝", color: "ディープレッド" },
  { id: 2, code: "MIT", name: "水戸ホーリーホック", stadium: "水戸信用金庫スタジアム（茨城県）", place: "J1初昇格", color: "ブルー" },
  { id: 3, code: "URW", name: "浦和レッズ", stadium: "埼玉スタジアム2002（埼玉県）", place: "優勝", color: "レッド" },
  { id: 4, code: "KSR", name: "柏レイソル", stadium: "三協フロンテア柏スタジアム（千葉県）", place: "優勝", color: "イエロー" },
  { id: 5, code: "JEF", name: "ジェフユナイテッド千葉", stadium: "フクダ電子アリーナ（千葉県）", place: "3位", color: "イエロー・グリーン" },
  { id: 6, code: "FCT", name: "FC東京", stadium: "味の素スタジアム（東京都）", place: "2位", color: "青・赤" },
  { id: 7, code: "TOK", name: "東京ヴェルディ", stadium: "味の素スタジアム（東京都）", place: "優勝", color: "グリーン" },
  { id: 8, code: "MCD", name: "FC町田ゼルビア", stadium: "町田GIONスタジアム（東京都）", place: "3位", color: "ブルー" },
  { id: 9, code: "KAW", name: "川崎フロンターレ", stadium: "Uvanceとどろきスタジアム by Fujitsu（神奈川県）", place: "優勝", color: "サックスブルー" },
  { id: 10, code: "YFM", name: "横浜F・マリノス", stadium: "日産スタジアム（神奈川県）", place: "優勝", color: "トリコロール" },
  { id: 11, code: "SMZ", name: "清水エスパルス", stadium: "IAIスタジアム日本平（静岡県）", place: "2位", color: "エスパルスオレンジ" },
  { id: 12, code: "NGE", name: "名古屋グランパス", stadium: "豊田スタジアム（愛知県）", place: "優勝", color: "グランパスレッド" },
  { id: 13, code: "KYO", name: "京都サンガF.C.", stadium: "サンガスタジアム by KYOCERA（京都府）", place: "5位", color: "パープル" },
  { id: 14, code: "GOS", name: "ガンバ大阪", stadium: "パナソニック スタジアム 吹田（大阪府）", place: "優勝", color: "ブルー・ブラック" },
  { id: 15, code: "CRZ", name: "セレッソ大阪", stadium: "YANMAR HANASAKA STADIUM（大阪府）", place: "3位", color: "セレッソピンク" },
  { id: 16, code: "VIS", name: "ヴィッセル神戸", stadium: "ノエビアスタジアム神戸（兵庫県）", place: "優勝", color: "クリムゾンレッド" },
  { id: 17, code: "FAG", name: "ファジアーノ岡山", stadium: "JFE晴れの国スタジアム（岡山県）", place: "J1初昇格", color: "ファジアーノレッド" },
  { id: 18, code: "HIR", name: "サンフレッチェ広島", stadium: "エディオンピースウイング広島（広島県）", place: "優勝", color: "バイオレット" },
  { id: 19, code: "AVI", name: "アビスパ福岡", stadium: "ベスト電器スタジアム（福岡県）", place: "7位", color: "ネイビー" },
  { id: 20, code: "VVR", name: "V・ファーレン長崎", stadium: "PEACE STADIUM Connected by SoftBank（長崎県）", place: "18位", color: "ブルー・オレンジ" }
];

let j2league = [
  { id: 1, code: "CON", name: "北海道コンサドーレ札幌", stadium: "大和ハウス プレミストドーム（北海道）", place: "J1 4位", color: "赤・黒" },
  { id: 2, code: "HAC", name: "ヴァンラーレ八戸", stadium: "プライフーズスタジアム（青森県）", place: "J2初昇格", color: "グリーン" },
  { id: 3, code: "VEG", name: "ベガルタ仙台", stadium: "ユアテックスタジアム仙台（宮城県）", place: "J1 2位", color: "ベガルタゴールド" },
  { id: 4, code: "BLA", name: "ブラウブリッツ秋田", stadium: "ソユースタジアム（秋田県）", place: "J2 10位", color: "ブルー" },
  { id: 5, code: "MON", name: "モンテディオ山形", stadium: "NDソフトスタジアム山形（山形県）", place: "J1 13位", color: "ブルー・ホワイト" },
  { id: 6, code: "IWA", name: "いわきFC", stadium: "ハワイアンズスタジアムいわき（福島県）", place: "J2 9位", color: "レッド" },
  { id: 7, code: "TCT", name: "栃木シティ", stadium: "CITY FOOTBALL STATION（栃木県）", place: "J2初昇格", color: "ブラック・ホワイト" },
  { id: 8, code: "RBA", name: "RB大宮アルディージャ", stadium: "NACK5スタジアム大宮（埼玉県）", place: "J1 5位", color: "オレンジ・ネイビー" },
  { id: 9, code: "YFC", name: "横浜FC", stadium: "ニッパツ三ツ沢球技場（神奈川県）", place: "J1 15位", color: "ハママリンブルー" },
  { id: 10, code: "SHB", name: "湘南ベルマーレ", stadium: "レモンガススタジアム平塚（神奈川県）", place: "J1 8位", color: "ライトグリーン" },
  { id: 11, code: "ALB", name: "アルビレックス新潟", stadium: "デンカビッグスワンスタジアム（新潟県）", place: "J1 6位", color: "オレンジ" },
  { id: 12, code: "VEN", name: "ヴァンフォーレ甲府", stadium: "JIT リサイクルインク スタジアム（山梨県）", place: "J1 13位", color: "ブルー" },
  { id: 13, code: "KAT", name: "カターレ富山", stadium: "富山県総合運動公園陸上競技場（富山県）", place: "J2 16位", color: "ブルー" },
  { id: 14, code: "JUB", name: "ジュビロ磐田", stadium: "ヤマハスタジアム(磐田)（静岡県）", place: "J1 優勝", color: "サックスブルー" },
  { id: 15, code: "FUJ", name: "藤枝MYFC", stadium: "藤枝総合運動公園サッカー場（静岡県）", place: "J2 12位", color: "藤色" },
  { id: 16, code: "TOK", name: "徳島ヴォルティス", stadium: "鳴門・大塚スポーツパークポカリスエットスタジアム（徳島県）", place: "J1 17位", color: "ブルー" },
  { id: 17, code: "IMA", name: "FC今治", stadium: "アシックス里山スタジアム（愛媛県）", place: "J2初昇格", color: "ブルー" },
  { id: 18, code: "SAG", name: "サガン鳥栖", stadium: "駅前不動産スタジアム（佐賀県）", place: "J1 5位", color: "サガンブルー" },
  { id: 19, code: "OIT", name: "大分トリニータ", stadium: "クラサスドーム大分（大分県）", place: "J1 4位", color: "ブルー" },
  { id: 20, code: "MYZ", name: "テゲバジャーロ宮崎", stadium: "いちご宮崎新富サッカー場（宮崎県）", place: "J2初昇格", color: "ピンク・ブルー" }
];

let supermarket = [
  { id: 1, code: "SCM", name: "セイコーマート", first_store: "北海道札幌市", count: 1189 },
  { id: 2, code: "UJB", name: "ウジエスーパー", first_store: "宮城県美里町", count: 31 },
  { id: 3, code: "YAO", name: "ヤオコー", first_store: "埼玉県小川町", count: 192 },
  { id: 4, code: "TRY", name: "ツルヤ", first_store: "長野県小諸市", count: 43 },
  { id: 5, code: "ICW", name: "いちやまマート", first_store: "山梨県甲府市", count: 13 },
  { id: 6, code: "SZS", name: "しずてつストア", first_store: "静岡県静岡市", count: 36 },
  { id: 7, code: "VLR", name: "バロー", first_store: "岐阜県恵那市", count: 243 },
  { id: 8, code: "HWP", name: "平和堂", first_store: "滋賀県彦根市", count: 158 },
  { id: 9, code: "FRD", name: "フレスタ", first_store: "広島県広島市", count: 65 },
  { id: 10, code: "SNI", name: "サンエー", first_store: "沖縄県宮古島市", count: 78 }
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});

app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});

app.get("/j1league", (req, res) => {
  res.render('j1league', { data: j1league });
});

app.get("/j1league/create", (req, res) => {
  res.render('j1league_new');
});

app.get("/j1league/:number", (req, res) => {
  const number = req.params.number;
  const detail = j1league[number];
  res.render('j1league_detail', { id: number, data: detail });
});

app.get("/j1league/delete/:number", (req, res) => {
  j1league.splice(req.params.number, 1);
  res.redirect('/j1league');
});

app.post("/j1league", (req, res) => {
  const id = j1league.length + 1;
  j1league.push({
    id: id,
    code: req.body.code,
    name: req.body.name,
    stadium: req.body.stadium,
    place: req.body.place,
    color: req.body.color
  });
  res.redirect('/j1league');
});

app.get("/j1league/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = j1league[number];
  res.render('j1league_edit', { id: number, data: detail });
});

app.post("/j1league/update/:number", (req, res) => {
  const number = req.params.number;
  j1league[number].code = req.body.code;
  j1league[number].name = req.body.name;
  j1league[number].stadium = req.body.stadium;
  j1league[number].place = req.body.place;
  j1league[number].color = req.body.color;
  res.redirect('/j1league');
});

app.get("/j2league", (req, res) => {
  res.render('j2league', { data: j2league });
});

app.get("/j2league/create", (req, res) => {
  res.render('j2league_new');
});

app.get("/j2league/:number", (req, res) => {
  const number = req.params.number;
  const detail = j2league[number];
  res.render('j2league_detail', { id: number, data: detail });
});

app.get("/j2league/delete/:number", (req, res) => {
  j2league.splice(req.params.number, 1);
  res.redirect('/j2league');
});

app.post("/j2league", (req, res) => {
  const id = j2league.length + 1;
  j2league.push({
    id: id,
    code: req.body.code,
    name: req.body.name,
    stadium: req.body.stadium,
    place: req.body.place,
    color: req.body.color
  });
  res.redirect('/j2league');
});

app.get("/j2league/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = j2league[number];
  res.render('j2league_edit', { id: number, data: detail });
});

app.post("/j2league/update/:number", (req, res) => {
  const number = req.params.number;
  j2league[number].code = req.body.code;
  j2league[number].name = req.body.name;
  j2league[number].stadium = req.body.stadium;
  j2league[number].place = req.body.place;
  j2league[number].color = req.body.color;
  res.redirect('/j2league');
});

app.get("/supermarket", (req, res) => {
  res.render('supermarket', { data: supermarket });
});

app.get("/supermarket/create", (req, res) => {
  res.render('supermarket_new');
});

app.get("/supermarket/:number", (req, res) => {
  const number = req.params.number;
  const detail = supermarket[number];
  res.render('supermarket_detail', { id: number, data: detail });
});

app.get("/supermarket/delete/:number", (req, res) => {
  supermarket.splice(req.params.number, 1);
  res.redirect('/supermarket');
});

app.post("/supermarket", (req, res) => {
  const id = supermarket.length + 1;
  supermarket.push({
    id: id,
    code: req.body.code,
    name: req.body.name,
    first_store: req.body.first_store,
    count: Number(req.body.count)
  });
  res.redirect('/supermarket');
});

app.get("/supermarket/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = supermarket[number];
  res.render('supermarket_edit', { id: number, data: detail });
});

app.post("/supermarket/update/:number", (req, res) => {
  const number = req.params.number;
  supermarket[number].code = req.body.code;
  supermarket[number].name = req.body.name;
  supermarket[number].first_store = req.body.first_store;
  supermarket[number].count = Number(req.body.count);
  res.redirect('/supermarket');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
