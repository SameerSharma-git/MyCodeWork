grid = [["a","a","a","a"],["a","b","b","a"],["a","b","b","a"],["a","a","a","a"]]

characters = coordinates = []

parentCoordinate = currentCoordinate = []

m = grid.__len__()
n = grid[0].__len__()
print(m,n)

for i, column in enumerate(grid):
    print(column, i)