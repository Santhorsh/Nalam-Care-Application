import sqlite3

def get_db_connection():
    conn = sqlite3.connect('patients.db')
    conn.row_factory = sqlite3.Row
    return conn

def get_patient_by_id(patient_id):
    conn = get_db_connection()
    patient = conn.execute('SELECT * FROM patients WHERE id = ?', (patient_id,)).fetchone()
    conn.close()
    return patient

def get_all_patients():
    conn = get_db_connection()
    patients = conn.execute('SELECT * FROM patients ORDER BY name').fetchall()
    conn.close()
    return patients

def add_patient(name, nic, dob, email, address, contact_no, picture, register_no):
    conn = get_db_connection()
    try:
        conn.execute('''INSERT INTO patients (name, nic, dob, email, address, contact_no, picture, register_no)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
                     (name, nic, dob, email, address, contact_no, picture, register_no))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False
    finally:
        conn.close()

def update_patient(patient_id, name, nic, dob, email, address, contact_no, picture, register_no):
    conn = get_db_connection()
    try:
        if picture:
            conn.execute('''UPDATE patients SET name=?, nic=?, dob=?, email=?, address=?, 
                         contact_no=?, picture=?, register_no=? WHERE id=?''',
                         (name, nic, dob, email, address, contact_no, picture, register_no, patient_id))
        else:
            conn.execute('''UPDATE patients SET name=?, nic=?, dob=?, email=?, address=?, 
                         contact_no=?, register_no=? WHERE id=?''',
                         (name, nic, dob, email, address, contact_no, register_no, patient_id))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False
    finally:
        conn.close()

def delete_patient(patient_id):
    conn = get_db_connection()
    conn.execute('DELETE FROM patients WHERE id = ?', (patient_id,))
    conn.commit()
    conn.close()