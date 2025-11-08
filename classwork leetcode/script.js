//leetcode-167 toSum
// /**
//  * @param {number[]} numbers
//  * @param {number} target
//  * @return {number[]}
//  */
var twoSum = function(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        let sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1]; // because it's 1-indexed, sksvum er mekic yst xndri
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
};

// 202.
/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    let sum=0;
    let tver= new Set()
while(n!==1){
 if(tver.has(n)){
     return false;
 }
     tver.add(n);
 while(n!==0){
     let d=n%10
     sum+=d*d,
     n=Math.floor(n/10)
 }
 if(sum===1){
     return true;
 }
 n=sum;
 sum=0;
}
return true;
}

//13.
var romanToInt = function(s) {
    const obj={
        'I':1,
        'V':5,
        'X':10,
        'L':50,
        'C':100,
        'D':500,
        'M':1000,
    }
    let n=s.length;
    let result=obj[s[n-1]];
    for(let i=n-2; i>=0; --i){
    if(obj[s[i]]<obj[s[i+1]]){
        result-=obj[s[i]]
    }
    else{
        result+=obj[s[i]]
    }
    }
    return result;
}


//217.
var containsDuplicate = function(nums) {
    const s=new Set();
    for(let num of nums){
          if (s.has(num)) {
            return true;
          }
        s.add(num);
    }
    return false;
};

