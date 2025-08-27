// Pi = 4/1 - 4/3 + 4/5 -4/7 .... ,It is the formula for pi 
function calcPI(iterations) {
    let pi = 0; divisor = 1;
    for(i=0; i <= iterations; i++) {
        pi = pi + (4/divisor) - (4/(divisor + 2));
        divisor = divisor + 4;
    } 
    document.getElementById("output1").value = pi.toFixed(10);
} 

let fibList = [];
function getFibList(howMany){
    for(i = 0; i < howMany; i++) {
        fibList[i] = fib(i);
    }
    fibList.shift();//splice //pop
     document.getElementById("output1").value = fibList;
}
function fib(whichNum) {
    let num1 = 1, num2 =0, temp, i = 0;

    while(i < whichNum) {dsa
        temp = num1;
        num1 = num1 + num2;
        num2 = temp;
        i++;
    }
    return num2;
}
let mlText = "My dear old ~ sat me down to hear some words of wisdom \n" +
"1. Give a man a ~ andd you ~ him for a day ~ a man to ~ and he'll ~ forever \n" +
"2. He who ~ at the right timme can ~ again \n" +
"3. Always wear ~ ~ in cqse you're in a ~ \n" +
"4. Don't use your ~ to wipe your ~ Always have a clean ~ with you";
//COnvert above stiring into arrray
let mLArray = mlText.split(" ");

//Create array for user input
let inputArray = [];



function madLibGenerator() {
        createInputArray();

if(checkForMissingIntput()){
    document.getElementById("output1").value = "Enter all values above"; 
}else{
    createMLSentence();
}
}

function createInputArray() {
    for (let i =0; i <= 13; i++) {
        inputArray[i] = document.getElementById("i"+ i).value;
    }
}

function checkForMissingIntput() {
   let defaultArrayVals = ["Person", "Noun", "Verb", "Adjective", "Plural Verb",
    "Body Part", "Event"
   ];

   for(let i =0; i < inputArray.length; i++) {
    if (defaultArrayVals.indexOf(inputArray[i]) > -1){
        return true;
    }
   }
   return false;
}

function createMLSentence() {
    let arrIndex = 0;
    for(i = 0; i< mLArray.length; i++) {
        let matchIndex = mLArray.indexOf("~");
        mLArray[matchIndex]  = inputArray[arrIndex];
        arrIndex++;
    }
    document.getElementById("output1").value=mLArray.join(" ");
}