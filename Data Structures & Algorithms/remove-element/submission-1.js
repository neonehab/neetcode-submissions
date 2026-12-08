class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let count = 0;
        for( let i = nums.length -1 ; i>=0 ; i--) {
            if(nums[i] === val) {
                nums.splice(i,1)
            } else {
                count++
            }
            
        }
        return count;
        

    }
}