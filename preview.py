"""Preview the built site offline: python preview.py  ->  http://localhost:8000"""
import http.server, socketserver, os, webbrowser
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "out"))
with socketserver.TCPServer(("", 8000), http.server.SimpleHTTPRequestHandler) as s:
    print("Open http://localhost:8000  (Ctrl+C to stop)"); webbrowser.open("http://localhost:8000"); s.serve_forever()
