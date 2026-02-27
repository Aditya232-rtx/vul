import os

class MyHTTPServer(BaseHTTPRequestHandler):

    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()

        if self.path == '/':
            files = [f for f in os.listdir('.') if not os.path.isdir(f) and not f.startswith('.')]
            html_content = get_html_directory_listing(files)
            self.wfile.write(html_content.encode())

        else:
            file_content = get_file_content(self.path[1:])
            self.wfile.write(file_content.encode())

def get_html_directory_listing(directory):
    return '<ul>' + ''.join(f'<li><a href="{f}">{f}</a></li>' for f in directory if not os.path.isdir(f) and not f.startswith('.')) + '</ul>'