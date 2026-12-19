from flask import Flask, render_template
import os

app = Flask(__name__)

print("PROJECT PATH:", os.getcwd())
print("STATIC PATH:", app.static_folder)
print("FILES:", os.listdir(app.static_folder))

@app.route("/")
def home():
    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)