import os
import re

DEBUG = os.environ.get("FLASK_DEBUG") == "1"

JSON_PATH = os.path.join('static', 'username_availability.json')

USERNAME_PATTERN = re.compile(r'^[A-Za-z0-9._-]{1,40}$')

REQUEST_TIMEOUT = 5
MAX_WORKERS = 25

HEADERS = {
    'User-Agent': (
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
        '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    ),
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
}
