# Brute Force Method
# nums1 = [1,2,3]
# nums2 = [2,4]
# common_values = []
# lowest_common_value = -1

# for n1 in nums1:
#     for n2 in nums2:
#         if n1 == n2: common_values.append(n1)

# for i, val in enumerate(common_values):
#     temp = common_values[i-1]
#     lowest_common_value = min(temp, val)

# print(lowest_common_value) 



# O(n+m) Time Complexity Solution
def findLeastCommonValue(nums1: list[int], nums2: list[int]):
    nums2_set = set(nums2)
    val = -1

    for num1 in nums1:
        if num1 in nums2_set:
            val = num1
            break

    return val

nums1 = [1,2,3]
nums2 = [4,7]

print(findLeastCommonValue(nums1, nums2))