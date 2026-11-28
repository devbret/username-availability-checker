import logging
from concurrent.futures import ThreadPoolExecutor

import requests

from .config import HEADERS, MAX_WORKERS, REQUEST_TIMEOUT
from .sites import WEBSITES

session = requests.Session()
session.headers.update(HEADERS)


def check_site(site, url_pattern, username):
    url = url_pattern.format(username=username)
    try:
        response = session.get(
            url, timeout=REQUEST_TIMEOUT, allow_redirects=False
        )
        if response.status_code == 404:
            return site, {'status': 'available', 'url': None}
        elif response.status_code == 200:
            return site, {'status': 'taken', 'url': url}
        else:
            return site, {'status': 'unsure', 'url': None}
    except requests.exceptions.RequestException as e:
        logging.debug('Request to %s failed: %s', site, e)
        return site, {'status': 'unreachable', 'url': None}


def check_username(username):
    results = {}
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = [
            executor.submit(check_site, site, url_pattern, username)
            for site, url_pattern in WEBSITES.items()
        ]
        for future in futures:
            site, result = future.result()
            results[site] = result

    ordered = {site: results[site] for site in WEBSITES if site in results}
    return {'username': username, 'results': ordered}
