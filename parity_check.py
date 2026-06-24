def is_solvable(board):
    """Check if a sliding puzzle configuration is solvable"""
    flat = []
    blank_row = 0
    for i in range(3):
        for j in range(3):
            if board[i][j] == 0:
                blank_row = 2 - i  # row from bottom (0-indexed)
            else:
                flat.append(board[i][j])
    
    # Count inversions
    inversions = 0
    for i in range(len(flat)):
        for j in range(i + 1, len(flat)):
            if flat[i] > flat[j]:
                inversions += 1
    
    # For 3x3, solvable if (inversions + blank_row_from_bottom) is even
    return (inversions + blank_row) % 2 == 0

start = [[1, 2, 3], [5, 4, 0], [7, 8, 6]]
target = [[1, 2, 3], [4, 5, 6], [7, 8, 0]]

print("Start solvable:", is_solvable(start))
print("Target solvable:", is_solvable(target))

# Let's check if they have the same permutation structure
flat_start = sorted([x for row in start for x in row if x != 0])
flat_target = sorted([x for row in target for x in row if x != 0])
print("Same numbers?", flat_start == flat_target)

# Check if one can transform into the other
flat_start_perm = [x for row in start for x in row if x != 0]
flat_target_perm = [x for row in target for x in row if x != 0]
print("Start permutation:", flat_start_perm)
print("Target permutation:", flat_target_perm)

# Count inversions in each
def count_inv(arr):
    count = 0
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):
            if arr[i] > arr[j]:
                count += 1
    return count

inv_start = count_inv(flat_start_perm)
inv_target = count_inv(flat_target_perm)
print(f"Inversions: start={inv_start}, target={inv_target}, parity match={inv_start % 2 == inv_target % 2}")
