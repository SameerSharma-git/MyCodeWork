grid = [["a","a","a","a"],["a","b","b","a"],["a","b","b","a"],["a","a","a","a"]]

rows, cols = len(grid), len(grid[0])
visited = []

isCycle = False

def dfs(x, y, px, py, char):
    visited.append([x,y])
    
    directions = [[0,1], [0,-1], [1,0], [-1,0]]

    for [dx, dy] in directions:
        nx, ny = x + dx, y + dy
        
        if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == char:
            if [nx, ny] in visited and [nx, ny] != [px, py]:
                return True
            
            if not [nx, ny] in visited:
                if dfs(nx, ny, x, y, char):
                    return True
                
    return False

for r in range(rows):
    if not isCycle:
        for c in range(cols):
            if [r, c] not in visited:
                if dfs(r, c, -1, -1, grid[r][c]):
                    print("True. There is a Cycle")
                    isCycle = True
                    break