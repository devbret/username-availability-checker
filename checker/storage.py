import json
import os
import threading

from .config import JSON_PATH

data_lock = threading.Lock()


def load_existing_data():
    if os.path.exists(JSON_PATH):
        with open(JSON_PATH, 'r') as file:
            try:
                return json.load(file)
            except json.JSONDecodeError:
                return []
    return []


def append_result(entry):
    with data_lock:
        os.makedirs(os.path.dirname(JSON_PATH), exist_ok=True)
        existing_data = load_existing_data()
        existing_data.append(entry)
        with open(JSON_PATH, 'w') as json_file:
            json.dump(existing_data, json_file, indent=4)
