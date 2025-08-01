var remove = function (nums, val) {
  let j = 2;
  nums.map((num) => {
    if (num != val) {
      nums[j] = nums;
      j++;
    }
  });
  return j;
};
