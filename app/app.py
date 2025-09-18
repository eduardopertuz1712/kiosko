from flask import Flask, render_template, jsonify, session, request, flash, url_for, redirect
from db import conectar_bd
from flask_cors import CORS
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.secret_key = "secret"
CORS(app)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form["email"]
        password = request.form["password"]
        print(email, password)
        # Conexión a la base de datos
        conn = conectar_bd()
        cur = conn.cursor()
        cur.execute("SELECT id, user_email, user_password FROM users WHERE user_email = %s", (email,))
        user = cur.fetchone()
        cur.close()
        conn.close()
        if user and check_password_hash(user[2], password):
            session["user_id"] = user[0]
            session["user_email"] = user[1]
            flash("Inicio de sesión exitoso", "success")
            print("good")
            return redirect(url_for("index"))
        else:
            flash("Usuario o contraseña incorrectos", "danger")
            print("error")
            return render_template("login.html")
    return render_template("login.html")

@app.route("/logout")
def logout():
    session.clear()
    flash("Sesión cerrada", "info")
    return redirect(url_for("login"))

@app.route("/session-status")
def session_status():
    return jsonify({
        "logged_in": "user_id" in session,
        "user_email": session.get("user_email", "")
    })

@app.route("/register")
def register():
    return render_template("register.html")

# Endpoint para productos
@app.route("/products", methods=["GET"])
def get_products():
    conn = conectar_bd()
    cur = conn.cursor()
    cur.execute("SELECT id, name, price, image, stock FROM products;")
    rows = cur.fetchall()
    cur.close()
    conn.close()

    products = [
        {"id": r[0], "name": r[1], "price": float(r[2]), "image": r[3], "stock": r[4]}
        for r in rows
    ]
    return jsonify(products)

if __name__ == "__main__":
    app.run(debug=True)