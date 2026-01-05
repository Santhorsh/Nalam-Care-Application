from flask import Flask, render_template, request, redirect, url_for, send_from_directory
from werkzeug.utils import secure_filename
import sqlite3, os

app = Flask("patient.py")
app.config['UPLOAD_FOLDER'] = os.path.join('static', 'uploads')
app.config['DATABASE'] = 'patients.db'

# --- DB Init ---
def init_db():
    with sqlite3.connect(app.config['DATABASE']) as conn:
        c = conn.cursor()
        c.execute('''CREATE TABLE IF NOT EXISTS patient (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT,
                        nic TEXT,
                        dob TEXT,
                        email TEXT,
                        address TEXT,
                        contact_no TEXT,
                        register_no TEXT,
                        picture TEXT
                    )''')
        conn.commit()
init_db()

# --- Routes ---
@app.route('/')
def home():
    return redirect(url_for('add_patient'))

@app.route('/add', methods=['GET', 'POST'])
def add_patient():
    if request.method == 'POST':
        data = {k: request.form[k] for k in
                ['name','nic','dob','email','address','contact_no','register_no']}

        filename = None
        if 'picture' in request.files:
            pic = request.files['picture']
            if pic and pic.filename:
                filename = secure_filename(pic.filename)
                os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
                pic.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))

        with sqlite3.connect(app.config['DATABASE']) as conn:
            c = conn.cursor()
            c.execute('''INSERT INTO patient
                        (name,nic,dob,email,address,contact_no,register_no,picture)
                        VALUES (?,?,?,?,?,?,?,?)''',
                      (data['name'], data['nic'], data['dob'], data['email'],
                       data['address'], data['contact_no'], data['register_no'], filename))
            conn.commit()
            pid = c.lastrowid

        return redirect(url_for('patient_profile', patient_id=pid))

    return render_template('add_patient.html')

@app.route('/patient/<int:patient_id>')
def patient_profile(patient_id):
    with sqlite3.connect(app.config['DATABASE']) as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM patient WHERE id=?", (patient_id,))
        row = c.fetchone()
    if not row:
        return "Patient not found", 404

    keys = ["id","name","nic","dob","email","address","contact_no","register_no","picture"]
    patient = dict(zip(keys, row))
    return render_template('patient_profile.html', patient=patient)

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    app.run(debug=True)
