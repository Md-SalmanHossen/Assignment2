//1.findMax
function findMax(number){
   if(number.length===0) return undefined;

   let maxNum=Math.max(...number);
   return maxNum;
}
const result=findMax([2,4,6,7,-1,-100,60]);
console.log("Max Number is:",result);

//2.countWords
function countWords(str){

   if(typeof str!=='string') return 0;
   const trimValue=str.trim();

   let wordCount =0;
   let haveWord=false;

   for(const char of trimValue){
      if(char !==' ' && !haveWord){
         haveWord=true;
         wordCount++;
      }else if(char===' ') haveWord= false;
   }

   return wordCount;
}
const result2=countWords("Assignment Question No. 2");
console.log("count words:",result2);

//3.calculateDifference
function calculateDifference(num1,num2){
   const sub= num1-num2;
   return sub;
}
const result3=calculateDifference(20,10);
console.log("Difference is:",result3);

//4.filterEvenNumbers
function filterEvenNumbers(numbers){
   let evenNumber=numbers.filter(num=>num%2===0);
   return evenNumber;
}
const result4=filterEvenNumbers([2,3,5,7,3,7,22,66,10]);
console.log("Even Number:",result4);

//5.sortArrayDescending
function sortArrayDescending(arr){
   let descNumber=[...arr].sort((a,b)=>b-a);
   return descNumber;
}
const result5=sortArrayDescending([1,2,4,5,6,7,8,-6,-5,55,40,22])
console.log("Descending order:",result5);

//6.isLeapYear
function isLeapYear(year){
   if((year%4===0 && year%100!==0) || (year%400===0)) return true;
   else return false;
}
const result6=isLeapYear(2000);
console.log("Leap year or not?",result6);

//7.reverseString
function reverseString(str){
   if(typeof str!=='string') return '';
   let reversed='';
   for(let i=str.length-1;i>=0;i--){
      reversed+=str[i];
   }
   return reversed;
}
const result7=reverseString("hello world");
console.log("Reverse string:",result7);

//8.sumArray
function sumArray(numbers){
   let sum=0;
   for(const num of numbers){
      sum+=num;
   }
   return sum;
}
const result8=sumArray([2,3,4,5,6,7,8,10])
console.log("Sum of array:",result8);




