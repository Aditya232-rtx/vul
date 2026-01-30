# Security Fix for RED-SAST-205900-4
cursor.execute('SELECT * FROM users WHERE id=%s', (user_id,))

# Ouroboros Security Fix (RED-SAST-205900-6):
cursor.execute('SELECT * FROM users WHERE id=%s', (user_id,))