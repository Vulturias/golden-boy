import http.server
import socketserver
import socket
import os

PORT = 8000

def get_ip_address():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

Handler = http.server.SimpleHTTPRequestHandler

# Allow serving files with correct MIME types
Handler.extensions_map.update({
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".html": "text/html",
})

print(f"Serving at port {PORT}")
ip = get_ip_address()
print(f"On your iPhone, open Safari and go to: http://{ip}:{PORT}")
print("Stop the server with Ctrl+C when done.")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
