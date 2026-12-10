"""
CCTV Real RTSP Streamer Bridge - MahaLab UNS Madiun
Menghubungkan RTSP H.264 Sub-Stream Public IP (36.64.78.211) ke Web Browser (MJPEG & JPEG Snapshot)
"""

import time
import socket
import threading
import os
import cv2
import numpy as np
from flask import Flask, Response, request, jsonify
from flask_cors import CORS

os.environ["OPENCV_FFMPEG_CAPTURE_OPTIONS"] = "rtsp_transport;tcp"

app = Flask(__name__)
CORS(app)

CAMERAS = {
    "55428_101": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 1",
        "room_name": "DVR Lt3 Cam 1",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/101",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/101",
        "active": True
    },
    "55428_201": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 2",
        "room_name": "DVR Lt3 Cam 2",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/201",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/201",
        "active": True
    },
    "55428_301": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 3",
        "room_name": "DVR Lt3 Cam 3",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/301",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/301",
        "active": True
    },
    "55428_401": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 4",
        "room_name": "DVR Lt3 Cam 4",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/401",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/401",
        "active": True
    },
    "55428_501": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 5",
        "room_name": "DVR Lt3 Cam 5",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/501",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/501",
        "active": True
    },
    "55428_601": {
        "port": 55428,
        "nama": "DVR Lantai 3 Kamera 6",
        "room_name": "DVR Lt3 Cam 6",
        "gedung": "Lantai 3 (DVR)",
        "ip_lan": "172.16.6.222",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55428/Streaming/Channels/601",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.222:554/Streaming/Channels/601",
        "active": True
    },
    "5541": {
        "port": 5541,
        "nama": "Ruang Lab. Komputer 2 (Ruang 3 Lt. 2)",
        "room_name": "RUANG LAB 1",
        "gedung": "Gedung 2 (Biru)",
        "ip_lan": "172.16.6.9",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5541/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.9:554/Streaming/Channels/102",
        "active": True
    },
    "5542": {
        "port": 5542,
        "nama": "Ruang Lab. Mikrokontroler (Ruang 4 Lt. 2)",
        "room_name": "Lab Mikrokontroller",
        "gedung": "Gedung 2 (Biru)",
        "ip_lan": "172.16.6.11",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5542/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.11:554/Streaming/Channels/102",
        "active": True
    },
    "5543": {
        "port": 5543,
        "nama": "Ruang Lab. THP 2 (Ruang 2 Lt. 1)",
        "room_name": "L1R4(LAB THP 2)",
        "gedung": "Gedung 2 / Oren",
        "ip_lan": "172.16.6.10",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5543/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.10:554/Streaming/Channels/102",
        "active": True
    },
    "5544": {
        "port": 5544,
        "nama": "Ruang Lab. THP 3 (Ruang 1 Lt. 1)",
        "room_name": "Lab 3 THP",
        "gedung": "Gedung 2 / Oren",
        "ip_lan": "172.16.6.12",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5544/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.12:554/Streaming/Channels/102",
        "active": True
    },
    "5545": {
        "port": 5545,
        "nama": "Belakang Gedung Biru (Pojok Barat)",
        "room_name": "Belakang Gedung Biru",
        "gedung": "Gedung 2 (Biru)",
        "ip_lan": "172.16.6.13",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5545/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.13:554/Streaming/Channels/102",
        "active": True
    },
    "5546": {
        "port": 5546,
        "nama": "Teras Lantai 2",
        "room_name": "Teras Lantai 2",
        "gedung": "Gedung 2 (Biru)",
        "ip_lan": "172.16.6.14",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:5546/Streaming/Channels/102",
        "alt_rtsp": "rtsp://operator:bismillah9x@172.16.6.14:554/Streaming/Channels/102",
        "active": True
    },
    "55413": {
        "port": 55413,
        "nama": "Lantai 2 Gedung 1",
        "room_name": "Lantai 2 Gedung 1",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.3",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55413/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.3:554/Streaming/Channels/102",
        "active": True
    },
    "55414": {
        "port": 55414,
        "nama": "Lab. THP 1 Gedung 1",
        "room_name": "Lab. THP 1 Gedung 1",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.4",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55414/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.4:554/Streaming/Channels/102",
        "active": True
    },
    "55415": {
        "port": 55415,
        "nama": "Lantai 3 Gedung 1",
        "room_name": "Lantai 3 Gedung 1",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.23",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55415/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.23:554/Streaming/Channels/102",
        "active": True
    },
    "55419": {
        "port": 55419,
        "nama": "Lantai 1 Gedung 1",
        "room_name": "Lantai 1 Gedung 1",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.2",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55419/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.2:554/Streaming/Channels/102",
        "active": True
    },
    "55421": {
        "port": 55421,
        "nama": "Lantai 2 Ruang 3",
        "room_name": "Lantai 2 Ruang 3",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.22",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55421/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.22:554/Streaming/Channels/102",
        "active": True
    },
    "55423": {
        "port": 55423,
        "nama": "Lantai 3 Ruang 1",
        "room_name": "Ruang Kelas (L3R1)",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.27",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55423/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.27:554/Streaming/Channels/102",
        "active": True
    },
    "55424": {
        "port": 55424,
        "nama": "Lantai 3 Ruang 2",
        "room_name": "Ruang Kelas III (L3R2)",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.25",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55424/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.25:554/Streaming/Channels/102",
        "active": True
    },
    "55425": {
        "port": 55425,
        "nama": "Lantai 1 Ruang 3",
        "room_name": "Lantai 1 Ruang 3",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.5",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55425/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.5:554/Streaming/Channels/102",
        "active": True
    },
    "55426": {
        "port": 55426,
        "nama": "Lantai 3 Ruang 4",
        "room_name": "L3R4",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.21",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55426/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.21:554/Streaming/Channels/102",
        "active": True
    },
    "55427": {
        "port": 55427,
        "nama": "Lantai 3 Ruang 3",
        "room_name": "L3R3",
        "gedung": "Gedung 1 (Hijau)",
        "ip_lan": "172.16.6.24",
        "rtsp": "rtsp://admin:bismillah9x@36.64.78.211:55427/Streaming/Channels/102",
        "alt_rtsp": "rtsp://admin:bismillah9x@172.16.6.24:554/Streaming/Channels/102",
        "active": True
    }
}

# Alias map for backwards compatibility
ALIAS_MAP = {
    "172.16.6.9": "5541",
    "172.16.6.11": "5542",
    "172.16.6.10": "5543",
    "172.16.6.12": "5544",
    "172.16.6.13": "5545",
    "172.16.6.14": "5546",
    "ruang lab 1": "5541",
    "lab mikrokontroller": "5542",
    "l1r4(lab thp 2)": "5543",
    "lab 3 thp": "5544",
    "belakang gedung biru": "5545",
    "teras lantai 2": "5546"
}

def resolve_cam_key(cam_param):
    if not cam_param:
        return "5542"
    p = str(cam_param).lower().strip()
    if p in CAMERAS:
        return p
    if p in ALIAS_MAP:
        return ALIAS_MAP[p]
    for key, data in CAMERAS.items():
        if p in data["room_name"].lower() or p in data["nama"].lower():
            return key
    return "5542"

# In-memory frame cache
FRAME_CACHE = {}
LAST_UPDATE = {}
LOCKS = {k: threading.Lock() for k in CAMERAS}

PUBLIC_CCTV_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "frontend", "public", "cctv")
os.makedirs(PUBLIC_CCTV_DIR, exist_ok=True)

class CameraWorker(threading.Thread):
    def __init__(self, cam_key):
        super().__init__(daemon=True)
        self.cam_key = cam_key
        self.cam_info = CAMERAS[cam_key]
        self.running = True

    def run(self):
        cam_key = self.cam_key
        rtsp_url = self.cam_info["rtsp"]
        
        while self.running:
            try:
                cap = cv2.VideoCapture(rtsp_url, cv2.CAP_FFMPEG)
                cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
                
                if not cap.isOpened():
                    time.sleep(2)
                    continue

                while self.running and cap.isOpened():
                    ret, frame = cap.read()
                    if not ret or frame is None:
                        time.sleep(0.04)
                        break

                    now_str = time.strftime("%Y-%m-%d %H:%M:%S") + " WIB"
                    
                    # Add subtle live watermark
                    h, w, _ = frame.shape
                    # Stamp banner at top
                    cv2.rectangle(frame, (0, 0), (w, 28), (10, 10, 10), -1)
                    cv2.putText(frame, f"LIVE • {self.cam_info['nama']} (Port {self.cam_info['port']})", 
                                (10, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1)
                    cv2.putText(frame, now_str, 
                                (w - 180, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 255, 128), 1)

                    _, buffer = cv2.imencode('.jpg', frame, [int(cv2.IMWRITE_JPEG_QUALITY), 80])
                    jpg_bytes = buffer.tobytes()

                    with LOCKS[cam_key]:
                        FRAME_CACHE[cam_key] = jpg_bytes
                        LAST_UPDATE[cam_key] = time.time()

                    # Save latest snapshot to public folder
                    try:
                        save_path = os.path.join(PUBLIC_CCTV_DIR, f"cam_{cam_key}.jpg")
                        with open(save_path, "wb") as f:
                            f.write(jpg_bytes)
                    except Exception:
                        pass

                    time.sleep(0.04) # ~25 fps

                cap.release()
            except Exception as e:
                time.sleep(1)

# Start background workers for all 6 cameras
for k in CAMERAS:
    worker = CameraWorker(k)
    worker.start()

@app.route('/health')
def health():
    status = {}
    now = time.time()
    for k, info in CAMERAS.items():
        last = LAST_UPDATE.get(k, 0)
        is_live = (now - last) < 5.0
        status[k] = {
            "name": info["nama"],
            "room": info["room_name"],
            "port": info["port"],
            "status": "online" if is_live else "connecting",
            "last_frame_seconds_ago": round(now - last, 2) if last > 0 else None
        }
    return jsonify({
        "service": "MahaLab Real CCTV Streamer",
        "total_cameras": len(CAMERAS),
        "cameras": status
    })

@app.route('/snapshot')
def snapshot():
    cam_param = request.args.get('cam', '5542')
    cam_key = resolve_cam_key(cam_param)
    
    with LOCKS[cam_key]:
        frame = FRAME_CACHE.get(cam_key)
        
    if frame is None:
        # Fallback to file if available
        save_path = os.path.join(PUBLIC_CCTV_DIR, f"cam_{cam_key}.jpg")
        if os.path.exists(save_path):
            with open(save_path, "rb") as f:
                frame = f.read()

    if frame:
        return Response(frame, mimetype='image/jpeg', headers={
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
        })
    else:
        return "Camera connecting...", 503

@app.route('/stream')
def stream():
    cam_param = request.args.get('cam', '5542')
    cam_key = resolve_cam_key(cam_param)

    with LOCKS[cam_key]:
        if FRAME_CACHE.get(cam_key) is None:
            return "Camera connecting...", 503

    def generate():
        last_sent = 0
        while True:
            with LOCKS[cam_key]:
                frame = FRAME_CACHE.get(cam_key)
                lut = LAST_UPDATE.get(cam_key, 0)

            if frame and lut != last_sent:
                last_sent = lut
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')
            time.sleep(0.04)

    return Response(generate(), mimetype='multipart/x-mixed-replace; boundary=frame', headers={
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
    })

if __name__ == '__main__':
    print("MahaLab Real CCTV RTSP Streamer running on http://0.0.0.0:5005")
    app.run(host='0.0.0.0', port=5005, threaded=True)
