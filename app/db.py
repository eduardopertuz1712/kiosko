import psycopg2

def conectar_bd():
    return psycopg2.connect(
        host="localhost",
        port="3301",
        user="postgres",     # tu usuario de postgres
        password="root",  # cámbialo por tu contraseña real
        dbname="mevb_shop"    # nombre de la BD que creaste
)
