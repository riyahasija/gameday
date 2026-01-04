let currency1 = document.querySelector('#currency1');
let currency2 = document.querySelector('#currency2');
let amount = document.querySelector('#number');
let text = document.querySelector('#text');

function processData(){
   let xhr = new XMLHttpRequest();
        xhr.open('GET','https://v6.exchangerate-api.com/v6/ef7f424367266756a38d7671/pair/'+currency1.value+'/'+currency2.value);
        xhr.responseType = "json";
        xhr.addEventListener('loadend',()=>{
            let obj = xhr.response;
            console.log(obj.conversion_rate);
            let conversionRate = obj.conversion_rate;
            let convertedAmount = conversionRate*(amount.value.trim());
            console.log(convertedAmount)
            console.log(conversionRate)
            console.log(amount.value.trim())
            text.textContent = "The converted rate is: "+convertedAmount;
           
        });
        xhr.send();
}

function displaySelect(){
     let xhr = new XMLHttpRequest();
        xhr.open('GET','https://v6.exchangerate-api.com/v6/ef7f424367266756a38d7671/codes');
        xhr.responseType = "json";
        xhr.addEventListener('loadend',()=>{
            console.log(xhr.response);
            let array = xhr.response.supported_codes;
            for(let i=0;i<array.length;i++){
                let option = document.createElement('option');
                option.value = array[i][0];
                option.textContent = array[i][1];
                currency1.appendChild(option);
                let option2 = document.createElement('option');
                option2.value = array[i][0];
                option2.textContent = array[i][1];
                currency2.appendChild(option2);
            }
        });
        xhr.send();
}

displaySelect();
