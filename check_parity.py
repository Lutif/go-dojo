def get_inversions(board):
    """Count inversions in a flattened board (excluding 0)"""
    flat = [val for row in board for val in row if val != 0]
    inversions = 0
    for i in range(len(flat)):
        for j in range(i + 1, len(flat)):
            if flat[i] > flat[j]:
                inversions += 1
    return inversions

def get_blank_row(board):
    """Get the row of the blank (0) from the bottom"""
    for i in range(len(board) - 1, -1, -1):
        for j in range(len(board[0])):
            if board[i][j] == 0:
                return len(board) - i

start = [[1, 2, 3], [5, 4, 0], [7, 8, 6]]
target = [[1, 2, 3], [4, 5, 6], [7, 8, 0]]

inv_start = get_inversions(start)
inv_target = get_inversions(target)
blank_start = get_blank_row(start)
blank_target = get_blank_row(target)

print(f"Start inversions: {inv_start}, blank row from bottom: {blank_start}")
print(f"Target inversions: {inv_target}, blank row from bottom: {blank_target}")
print(f"Start parity: {(inv_start + blank_start) % 2}")
print(f"Target parity: {(inv_target + blank_target) % 2}")
print(f"Same parity? {((inv_start + blank_start) % 2) == ((inv_target + blank_target) % 2)}")
