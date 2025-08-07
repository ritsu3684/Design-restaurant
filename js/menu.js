const meet = document.querySelector('#meet');
const lists = [
    {
        img: '32901701_s.jpg',
        name: 'トマトソースのハンバーグ',
        price: '￥980',
    },
    {
        img: '28214519_s.jpg',
        name: 'チーズハンバーグ',
        price: '￥1050',
    },
    {
        img: '23837303_s.jpg',
        name: '和風ハンバーグ',
        price: '￥1050',
    },
    {
        img: '33172650_s.jpg',
        name: 'ステーキ',
        price: '￥980',
    },
    {
        img: '32863532_s.jpg',
        name: 'ミックスグリル',
        price: '￥1150',
    },
];

for(let i = 0; i < lists.length; i++){
    const {img, name, price} = lists[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p></div>`;
    meet.insertAdjacentHTML('beforeend', content);
}

const curry = document.querySelector('#curry');
const listc = [
    {
        img: '33102791_s.jpg',
        name: 'カレー',
        price: '￥980',
    },
    {
        img: '26174918_s.jpg',
        name: 'ハンバーグカレー',
        price: '￥1210',
    },
];

for(let i = 0; i < listc.length; i++){
    const {img, name, price} = listc[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p></div>`;
    curry.insertAdjacentHTML('beforeend', content);
}
const pasta = document.querySelector('#pasta')
const listp = [
    {
        img: '32829415_s.jpg',
        name: 'ミートソースパスタ',
        price: '￥990',
    },
    {
        img: '32766863_s.jpg',
        name: 'たらこクリームパスタ',
        price: '￥1020',
    },
    {
        img: '24229203_s.jpg',
        name: 'ペペロンチーノ',
        price: '￥1020',
    },
    {
        img: '31634673_s.jpg',
        name: 'ボンゴレパスタ',
        price: '￥1220',
    },
]
 
for(let i = 0; i < listp.length; i++){
    const {img, name, price} = listp[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p></div>`;
    pasta.insertAdjacentHTML('beforeend', content);
}

const side = document.querySelector('#side')
const listsub = [
    {
        img: '28819928_s.jpg',
        name: 'シュリンプ&ポテト',
        price: '￥630',
    },
    {
        img: '32904814_s.jpg',
        name: 'コーンスープ',
        price: '￥350',
    },
    {
        img: '30147664_s.jpg',
        name: 'オニオンスープ',
        price: '￥350',
    },
]

for(let i = 0; i < listsub.length; i++){
    const {img, name, price} = listsub[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p></div>`;
    side.insertAdjacentHTML('beforeend', content);
}

const rice = document.querySelector('#rice') 
const listri = [
    {
        img: '32960521_s.jpg',
        name: 'ライス',
        price: '大　￥230',
        price2: '中　￥190',
        price3: '小　￥150',
    },
]

for(let i = 0; i < listri.length; i++){
    const {img, name, price, price2, price3} = listri[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p><p>${price2}</p><p>${price3}</p></div>`;
    rice.insertAdjacentHTML('beforeend',content);
}

const desert = document.querySelector('#desert')
const listd = [
    {
        img: '32644011_s.jpg',
        name: 'イチゴパフェ',
        price: '￥530',
    },
    {
        img: '32751508_s.jpg',
        name: 'チョコミントパフェ',
        price: '￥550',
    },
    {
        img: '24082863_s.jpg',
        name: '抹茶パフェ',
        price: '￥520',
    },
    {
        img: '32988012_s.jpg',
        name: 'チョコワッフル',
        price: '￥610',
    },
    {
        img: '24592339_s.jpg',
        name: 'バニラアイス',
        price: '￥340',
    },
]

for(let i = 0; i < listd.length; i++){
    const {img, name, price} = listd[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}</p></div>`;
    desert.insertAdjacentHTML('beforeend', content);
}