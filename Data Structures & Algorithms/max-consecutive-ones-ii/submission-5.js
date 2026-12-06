class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0;
        let max = 0;
        let count2 = 0;
        for (let i = 0; i < nums.length; i++) {
            
            if(nums[i] !== 1) {
                count2=0
                count2 = count + 1;
                count=0
               
            } else {
                count++;
               if(count2 > 0) {
                count2++
               }
            }
            max = Math.max(max, count2, count);
        }
        return max
    }
}
