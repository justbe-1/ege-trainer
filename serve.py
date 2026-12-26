"""Локальный сервер для ЕГЭ Тренажёра (офлайн).

Запуск:  python serve.py
Затем открыть адрес, который выведет сервер (обычно http://localhost:8000).

Отличия от `python -m http.server`:
  * корректные MIME-типы шрифтов (woff2/woff/ttf) для KaTeX и Firefox;
  * если порт занят, автоматически берётся следующий свободный.
"""

import http.server
import os

BASE_PORT = 8000
MAX_PORT = BASE_PORT + 20


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".woff2": "font/woff2",
        ".woff": "font/woff",
        ".ttf": "font/ttf",
        ".otf": "font/otf",
        ".mjs": "text/javascript",
        ".svg": "image/svg+xml",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    port = BASE_PORT
    httpd = None
    while port < MAX_PORT:
        try:
            httpd = Server(("0.0.0.0", port), Handler)
            break
        except OSError:
            port += 1

    if httpd is None:
        raise SystemExit(f"Не удалось найти свободный порт в диапазоне {BASE_PORT}–{MAX_PORT - 1}")

    print(f"ЕГЭ Тренажёр: http://localhost:{port}")
    print("Остановить: Ctrl+C")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
