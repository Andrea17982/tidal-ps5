import http.server, socket, pathlib, sys, ipaddress

root = pathlib.Path(__file__).resolve().parent
class Player(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path in ('/', '/index.html'):
            data, mime = (root/'index.html').read_bytes(), 'text/html; charset=utf-8'
        elif self.path == '/soffio.svg':
            data, mime = (root/'soffio.svg').read_bytes(), 'image/svg+xml'
        elif self.path == '/stereo.flac':
            data, mime = (root/'stereo.flac').read_bytes(), 'audio/flac'
        else:
            return self.send_error(404)
        self.send_response(200)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Referrer-Policy', 'no-referrer')
        self.end_headers()
        self.wfile.write(data)

def address():
    if len(sys.argv)>1:
        return sys.argv[1]
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.connect(('192.0.2.1', 80))  # scelta interfaccia, senza invio dati
        return sock.getsockname()[0]

try:
    host = ipaddress.IPv4Address(address())
    if not any(host in ipaddress.ip_network(net) for net in
               ['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16','127.0.0.0/8']):
        raise ValueError('Usa un IPv4 privato del computer')
    with http.server.ThreadingHTTPServer((str(host),8765),Player) as server:
        print('Apri sulla PS5 http://%s:8765/   (Ctrl+C per fermare)'%host,flush=True)
        server.serve_forever()
except KeyboardInterrupt:
    pass
except (OSError,ValueError) as err:
    sys.exit('%s - Verifica la porta e indica l’IPv4 LAN del PC dopo avvia.py'%err)
