//自販機の最初に入っている金額
let Money = 0;

//自販機の釣り銭の初期残高
let changeReserve = 1000;

//入金処理：htmlのボタンでinsertMoneyと連動
function insertMoney(){
    //html側で入力されたmoneyInputをinputAに保存
    const inputA = document.getElementById('moneyInput');
    //inputA.valueを取り出す。Numberで数値データに変換
    const moneyInput = Number(inputA.value);

    //1000円より大きいか、0以下ならresultで文を表示
    //htmlで<h3 id="result"></h3>
    if (moneyInput > 1000 || moneyInput <= 0){
        document.getElementById("result").innerText = "1円〜1000円で入力してください";
        //再入力の際に入力欄を空っぽにする
        inputA.value = "";
        return;
    }

    Money += moneyInput;

    //投入金額の表示
    document.getElementById("result").innerText = `${moneyInput}円受け取りました。`;
    //投入金額合計上
    document.getElementById("result2").innerText = `${Money}円`;
    //入力欄を空に
    inputA.value = "";

    setTimeout(function(){
            document.getElementById("result").innerText = "";
        }, 5000);
}

//返金処理
function refund(){
    //お金が入っていない場合の処理
    if(Money === 0){
        document.getElementById("result").innerText = `返金するお金がありません。`;

        setTimeout(function(){
            document.getElementById("result").innerText = "";
        }, 5000);
        
        //お金が入っている場合の処理
    }else{
        //今入っている金額をchangeAという臨時の変数に
        const changeA = Money;
        //自販機の中のお金を0円にリセット
        Money = 0;
        document.getElementById("result").innerText = `${changeA}円返金されました。`;
        //投入金額合計上
        document.getElementById("result2").innerText = `${Money}円`;

        setTimeout(function(){
            document.getElementById("result").innerText = "";
        }, 5000);
    }
}

const item = [
    {id: 1,name: "水", price: 90, stock: 0},
    {id: 2,name: "お茶", price: 150, stock: 2},
    {id: 3,name: "コーヒー", price: 170, stock: 3},
    {id: 4,name: "エナジードリンク", price: 230, stock: 1},
    {id: 5,name: "ビール", price: 320, stock: 3},
    {id: 6,name: "コーラ", price: 190, stock: 3},
];

//購入処理. 押されたボタンの商品名が届く
function buyProduct(nameInput){
    //？item の中から、ボタンから届いた名前（nameInput）と、データ内の名前（goods.name）が完全に一致する商品（オブジェクト）を1つだけ探し出し、selectedItem という変数に丸ごと保存。
    const selectedItem = item.find(goods => goods.name === nameInput);
    //見つけた商品から価格を取り出す
    const productPrice = selectedItem.price;

    //在庫管理：在庫が0以下だったら購入処理終了
    if(selectedItem.stock <= 0){
        document.getElementById("result").innerText = `${selectedItem.name}は売り切れです。`;
        return;
    }

    //在庫があった場合、購入可能かの判別
    if(Money >= productPrice){
        //購入可能な場合お釣りの計算へ
        const change = Money - productPrice;

        //釣り銭切れチェック
        if (change > changeReserve){
            document.getElementById("result").innerText = "釣り銭が不足しているため、購入できません。";
            return;
        }

        //在庫を-1
        selectedItem.stock -= 1;
        
        //在庫が減ったため、HTML側の在庫表示も更新
        document.getElementById(`stock-${nameInput}`).innerText = selectedItem.stock

        //自販機内の釣り銭を減らす処理
        changeReserve -= change;

        document.getElementById("result").innerText = `${selectedItem.name}が購入されました。お釣りは${change}円です。`;

        setTimeout(function(){
            document.getElementById("result").innerText = "";
        }, 5000);

        //お釣りを払ったため、入金を0に
        Money = 0;

        //投入金額合計上
        document.getElementById("result2").innerText = `${Money}円`;

        //残高不足の場合
    }else{
        document.getElementById("result").innerText = `購入できませんでした。お金が足りません。`;
    }
}