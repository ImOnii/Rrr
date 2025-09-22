#!/usr/bin/env python3
import http.server
import socketserver
import os
import urllib.request
import urllib.parse
import json

PORT = 5000
BACKEND_URL = "http://localhost:3001"
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class ProxyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def do_GET(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        elif self.path == '/' or self.path == '':
            self.path = '/simple.html'
            return super().do_GET()
        else:
            return super().do_GET()
    
    def do_POST(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        else:
            self.send_error(405, "Method not allowed")
    
    def do_PUT(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        else:
            self.send_error(405, "Method not allowed")
    
    def do_DELETE(self):
        if self.path.startswith('/api/'):
            self.proxy_request()
        else:
            self.send_error(405, "Method not allowed")
    
    def proxy_request(self):
        try:
            # Build the backend URL
            backend_url = BACKEND_URL + self.path
            
            # Prepare the request
            headers = {}
            content_length = self.headers.get('content-length')
            data = None
            
            if content_length:
                data = self.rfile.read(int(content_length))
                headers['Content-Type'] = self.headers.get('content-type', 'application/json')
            
            # Create the request
            req = urllib.request.Request(backend_url, data=data, headers=headers, method=self.command)
            
            # Make the request to backend
            with urllib.request.urlopen(req) as response:
                response_data = response.read()
                
                # Send response back to client
                self.send_response(response.code)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                self.end_headers()
                self.wfile.write(response_data)
                
        except Exception as e:
            print(f"Proxy error: {e}")
            self.send_error(500, f"Proxy error: {str(e)}")

with socketserver.TCPServer(("0.0.0.0", PORT), ProxyHTTPRequestHandler) as httpd:
    print(f"Server running at http://0.0.0.0:{PORT}")
    httpd.serve_forever()