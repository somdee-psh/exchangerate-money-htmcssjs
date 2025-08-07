const currency_one = document.getElementById("currency-one");
const currency_two = document.getElementById("currency-two");


const amount_one = document.getElementById("amount-one");
const amount_two = document.getElementById("amount-two");

const rateText = document.getElementById('rate');
const swap_btn = document.getElementById("btn");


currency_one.addEventListener("change",calulateMoney);
currency_two.addEventListener("change",calulateMoney);
amount_one.addEventListener("input",calulateMoney);
amount_two.addEventListener("input",calulateMoney);

function calulateMoney(){
    const one = currency_one.value;
    const two = currency_two.value;

    fetch(`https://api.exchangerate-api.com/v4/latest/${one}`)
    .then(res=>res.json()).then(data=>{
        const rate = data.rates[two];
        rateText.innerText = `1  ${one} = ${rate} ${two} `;
        amount_two.value = (amount_one.value*rate).toFixed(2);
    })
    
}

swap_btn.addEventListener("click", ()=>{
    // LAK => USD || LAK => USD

    const temp = currency_one.value; // ຕົ້ນທາງ
    currency_one.value = currency_two.value;
    currency_two.value = temp
    calulateMoney();

})
calulateMoney();