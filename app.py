import logging

from flask import Flask

from checker.config import DEBUG
from checker.routes import bp

app = Flask(__name__)
app.register_blueprint(bp)

logging.basicConfig(level=logging.DEBUG if DEBUG else logging.INFO)


if __name__ == "__main__":
    app.run(debug=DEBUG)
