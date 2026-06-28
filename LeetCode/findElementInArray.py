import math
numbers = list(range(1, 10001))

def algo1(Array, target):
    i = 0
    low = 0
    high = len(Array) - 1
    
    while low<=high:
        i += 1
        middleIndex = math.floor((high+low)/2)         
        
        if Array[low] == target:
            return low
        elif Array[high] == target:
            return high
        elif Array[middleIndex] == target:
            return middleIndex
        else:
            if Array[middleIndex] > target:
                high = middleIndex - 1
            else:
                low = middleIndex + 1
    return "Not found!"
                
def algo2(Array, target):
    for index, num in enumerate(Array):
        if num == target:
            return index
    return "Not Found"
                
# print(algo1(numbers, 9950))
print(algo2(numbers, 9950))