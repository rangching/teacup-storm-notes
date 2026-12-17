// 互動實驗室（由 site_add_lab.py 自動寫入，也可以手動改）
// unit：對應 content.js 的單元 id；file／poster：相對網站根目錄的路徑
window.LABS = [
  {
    "id": "piston_lab",
    "unit": "u01",
    "title": "活塞實驗室：壓力從哪裡來",
    "desc": "調溫度與體積，壓力計由粒子撞牆的動量轉移算出，旁邊對照 NkT/V",
    "tips": [
      "拖曳畫面旋轉，滾輪縮放",
      "把體積拉到 0.5 L：壓力約變 2 倍",
      "把溫度拉到 600 K：壓力約變 2 倍"
    ],
    "file": "labs/piston_lab.html",
    "poster": "labs/piston_lab.jpg",
    "tool": "machine"
  }
];
