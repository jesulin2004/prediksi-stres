from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load("model_stress.pkl")

fitur = [
    'VAR001','VAR002','VAR003','RVAR4','RVAR5','VAR006',
    'RVAR7','RVAR8','VAR009','VAR010','VAR011','VAR012','VAR013',
    'RVAR14','RVAR15','RVAR16','VAR017','VAR018','VAR019'
]

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    df = pd.DataFrame([[data[f] for f in fitur]], columns=fitur)
    pred = model.predict(df)

    return jsonify({
        "stress_level": pred[0]
    })

if __name__ == "__main__":
    app.run(debug=True)