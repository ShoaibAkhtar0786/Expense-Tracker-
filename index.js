// const state={
//     earnings:0,
//     expense:0,
//     net:0,
//     transactions:[
//         {
//             id:5,
//             text:"Demo",
//             amount:500,
//             type:"credit",

//         },
//         {
//            id:5,
//             text:"Demo Debit",
//             amount:500,
//             type:"debit", 
//         },
//     ],
// };



// const transactionformEL=document.getElementById('transactionforme');

// const renderTransactions=()=>{
//     const transactionContainerEl=document.querySelector(".transactions");
//     const netAmountEl=document.getElementById("netAmount");
//     const earningEl=document.getElementById("earning");
//      const expenseEl=document.getElementById("expense");

//      const transactions=state.transactions;

//      let earning=0;
//      let expense=0;
//      let net=0;
//         transactionContainerEl.innerHTML="";

//      transactions.forEach((transaction)=>{
//         const {id,amount,text,type}=transaction;
//         const isCredit=type=="credit"? true:false;
//         const sign=isCredit ? "+" : "-";
//         const transactionEl=`
//           <div class="transaction" id=${id}>
//                     <div class="left">
//                         <p>${text}</p>
//                         <p>${sign}+ ₹ ${amount} </p>
//                     </div>
//                     <div class="status ${isCredit ? "credit":"debit"}"> ${isCredit ? "C": "D"}</div>
                    
//                 </div>`;
//                 earning+=isCredit ? amount :0;
//                 expense+=!isCredit ? amount :0;
//                 net =earning -expense;
//              transactionContainerEl.insertAdjacentHTML("afterbegin",transactionEl);
//      });
//     transactionContainerEl=`₹ ${net}`;
//     netAmountEl.innerHTML=`₹ ${earning}`;
//     earningEl.innerHTML=`₹ ${expense}`

// };

// const addTransaction=(e)=>{
//     e.preventDefault();
//     const isEarn=e.submitter.id=="earnbtn"? true :false;

//     const formData= new FormData(transactionformEL);
//     const tData={};

//     formData.forEach((value,key)=>{
//         tData[key]=value;
//     });
//     const {text,amount}=tData;
//     const transaction={
//         id:Math.floor(Math.random()*1000),
//         text:text,
//         amount: +amount,
//         type:isEarn? "credit" :"debit",

//     };
//     state.transactions.push(transaction);
//     renderTransactions();
//     console.log({state});
// };
// transactionformEL.addEventListener("submit",addTransaction);



const state = {
    earnings: 0,
    expense: 0,
    net: 0,
    transactions: [
        {
            id: 1,
            text: "Demo",
            amount: 0,
            type: "credit",
        },
        // {
        //     id: 2,
        //     text: "Demo Debit",
        //     amount: 0,
        //     type: "debit",
        // },
    ],
};

const transactionformEL = document.getElementById('transactionforme');

const renderTransactions = () => {
    const transactionContainerEl = document.querySelector(".transactions");
    const netAmountEl = document.getElementById("netAmount");
    const earningEl = document.getElementById("earning");
    const expenseEl = document.getElementById("expense");

    let earning = 0;
    let expense = 0;

    // Clear previous transaction elements before rendering
    transactionContainerEl.innerHTML = "";

    state.transactions.forEach((transaction) => {
        const { id, amount, text, type } = transaction;
        const isCredit = type === "credit";
        const sign = isCredit ? "+" : "-";

        const transactionEl = `
            <div class="transaction" id="${id}">
                <div class="left">
                    <p>${text}</p>
                    <p>${sign} ₹ ${amount}</p>
                </div>
                <div class="status ${isCredit ? "credit" : "debit"}">
                    ${isCredit ? "C" : "D"}
                </div>
            </div>`;

        if (isCredit) {
            earning += amount;
        } else {
            expense += amount;
        }

        transactionContainerEl.insertAdjacentHTML("afterbegin", transactionEl);
    });

    // Calculate net total
    const net = earning - expense;

    // ✅ CORRECT ASSIGNMENTS:
    netAmountEl.innerHTML = `₹ ${net}`;
    earningEl.innerHTML = `₹ ${earning}`;
    expenseEl.innerHTML = `₹ ${expense}`;
};

const addTransaction = (e) => {
    e.preventDefault();
    const isEarn = e.submitter.id === "earnbtn";

    const formData = new FormData(transactionformEL);
    const tData = {};

    formData.forEach((value, key) => {
        tData[key] = value;
    });

    const { text, amount } = tData;

    // Basic validation
    if (!text.trim() || !amount) return;

    const transaction = {
        id: Math.floor(Math.random() * 100000),
        text: text,
        amount: +amount,
        type: isEarn ? "credit" : "debit",
    };

    state.transactions.push(transaction);
    renderTransactions();
    transactionformEL.reset(); // Resets form fields after submission
};

// Listeners & Initial Render
transactionformEL.addEventListener("submit", addTransaction);
// renderTransactions(); // Initial render on page load