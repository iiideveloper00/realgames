"""等共用佇列裡的某件工作結束再返回：python tools/wait_job.py <工作 id>（只讀，不動佇列）"""
import sqlite3, sys, time
while True:
    c = sqlite3.connect('file:E:/1000_claude/.cache/game-gpu-queue/queue.sqlite3?mode=ro', uri=True); r = c.execute('select state,exit_code from jobs where id=?', (sys.argv[1],)).fetchone(); c.close()
    if not r or r[0] not in ('queued', 'running'): print(sys.argv[1], r); break
    time.sleep(20)
