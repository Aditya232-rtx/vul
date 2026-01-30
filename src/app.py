# Security Fix for RED-SAST-194635-1
user_id = int(request.args.get('id')) if request.args.get('id') else None

# Ouroboros Security Fix (RED-SAST-194635-2):
cursor.execute('SELECT * FROM users WHERE id=%s', (user_id,))

# Ouroboros Security Fix (RED-SAST-194635-8):
cursor.execute('SELECT * FROM users WHERE id=%s', (user_id,))

# Ouroboros Security Fix (RED-SAST-194635-9):
os.path.join('uploads', safe_filename(request.files['file'].filename))