import logging

from flask import Blueprint, jsonify, render_template, request

from .config import USERNAME_PATTERN
from .lookup import check_username
from .storage import append_result, load_existing_data

bp = Blueprint('main', __name__)


@bp.route('/')
def index():
    existing_data = load_existing_data()
    most_recent = existing_data[-1]['username'] if existing_data else None

    return render_template('index.html', most_recent=most_recent)


@bp.route('/saved-data', methods=['GET'])
def saved_data():
    return jsonify(load_existing_data())


@bp.route('/check', methods=['POST'])
def check():
    try:
        username = request.form.get('username', '').strip()
        if not USERNAME_PATTERN.match(username):
            return jsonify({
                'error': 'Invalid username. Use 1-40 letters, digits, '
                         'dots, hyphens or underscores.'
            }), 400

        logging.debug('Checking username: %s', username)
        new_results = check_username(username)
        append_result(new_results)

        return jsonify(new_results)
    except Exception as e:
        logging.error('Error checking username:', exc_info=e)
        return jsonify({'error': str(e)}), 500
