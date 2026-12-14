import os
import signal
import subprocess
import sys
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

SERVICES = [
    ("Module 1 (Recovery)", BASE_DIR / "modules" / "module1_recovery" / "backend", [sys.executable, "app.py"]),
    ("Module 2 (Link Check)", BASE_DIR / "modules" / "module2_link" / "backend", [sys.executable, "app.py"]),
    ("Module 3 (Financial)", BASE_DIR / "modules" / "module3_financial" / "backend", [sys.executable, "app.py"]),
    ("Module 4 (Safety)", BASE_DIR / "modules" / "module4_safety", [sys.executable, "safety_api.py"]),
]


def main():
    procs = []
    try:
        for name, cwd, cmd in SERVICES:
            print(f"Starting {name}...")
            proc = subprocess.Popen(cmd, cwd=str(cwd))
            procs.append((name, proc))
            time.sleep(0.5)

        print("Starting Central API Gateway...")
        gw = subprocess.Popen([sys.executable, "gateway.py"], cwd=str(BASE_DIR))
        procs.append(("Gateway", gw))

        while True:
            for name, proc in procs:
                code = proc.poll()
                if code is not None:
                    print(f"{name} exited with code {code}. Shutting down.")
                    return code
            time.sleep(2)
    except KeyboardInterrupt:
        print("Shutting down services...")
        return 0
    finally:
        for _, proc in procs:
            if proc.poll() is None:
                proc.terminate()
        for _, proc in procs:
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()


if __name__ == "__main__":
    raise SystemExit(main())
