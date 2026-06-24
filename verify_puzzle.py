from collections import deque

def board_to_string(board):
    return ''.join(str(cell) for row in board for cell in row)

def string_to_board(s):
    board = []
    for i in range(3):
        board.append([int(s[i*3+j]) for j in range(3)])
    return board

def get_neighbors(state):
    board = string_to_board(state)
    neighbors = []
    
    # Find 0 position
    zero_row, zero_col = None, None
    for i in range(3):
        for j in range(3):
            if board[i][j] == 0:
                zero_row, zero_col = i, j
                break
    
    # Try all four directions
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        new_row = zero_row + dr
        new_col = zero_col + dc
        
        if 0 <= new_row < 3 and 0 <= new_col < 3:
            board[zero_row][zero_col], board[new_row][new_col] = board[new_row][new_col], board[zero_row][zero_col]
            neighbors.append(board_to_string(board))
            board[zero_row][zero_col], board[new_row][new_col] = board[new_row][new_col], board[zero_row][zero_col]
    
    return neighbors

def bfs_sliding_puzzle(start, target):
    start_str = board_to_string(start)
    target_str = board_to_string(target)
    
    if start_str == target_str:
        return 0
    
    queue = deque([(start_str, 0)])
    visited = {start_str}
    
    while queue:
        current, moves = queue.popleft()
        
        if current == target_str:
            return moves
        
        for neighbor in get_neighbors(current):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, moves + 1))
    
    return -1

start = [[1, 2, 3], [5, 4, 0], [7, 8, 6]]
target = [[1, 2, 3], [4, 5, 6], [7, 8, 0]]

result = bfs_sliding_puzzle(start, target)
print(f"Minimum moves: {result}")
