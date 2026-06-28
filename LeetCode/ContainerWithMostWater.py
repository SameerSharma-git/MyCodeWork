"""Time complexity: O(n2)"""

# height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
# max_volume = 0

# for i, y1 in enumerate(height):
#     for j, y2 in enumerate(height):
#         if i != j:
#             x = abs(j-i)
#             y = min(y1, y2)
                
#             max_volume = max(max_volume, x*y)
            
# print(max_volume)

"""Time complexity: O(n)"""

height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
max_volume = 0

left = 0
right = len(height) - 1

while left < right:
    # 1. Calculate the current width (x) using 'left' and 'right'
    current_width = right - left
    
    # 2. Find the limiting height (y) between height[left] and height[right]
    limitting_height = min(height[left], height[right])
    
    # 3. Calculate volume and update max_volume if it's bigger
    max_volume = max(max_volume, limitting_height*current_width)
    
    # 4. Move the pointer that has the SHORTER height inward
    if height[left] < height[right]:
        left += 1
    else:
        right -= 1

print(max_volume)