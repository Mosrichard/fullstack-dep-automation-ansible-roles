# Mini Full-Stack App Deployment with Ansible Roles

This project demonstrates a simple full-stack application with **frontend, backend, and database** deployed on two servers using **Ansible roles**. The frontend communicates with the backend over HTTP. MySQL is hosted on the backend server.

---

## 📁 Project Structure

Devops_Projects/
├─ inventory.ini # Ansible inventory file with server IPs
├─ deployment.yaml # Main playbook
├─ frontend/
│ ├─ tasks/main.yaml # Frontend tasks
│ └─ files/
│ ├─ index.html # Frontend HTML
│ └─ frontend.conf # Nginx config
├─ backend/
│ ├─ tasks/main.yaml # Backend tasks
│ └─ files/
│ ├─ backend.js # Node.js backend code
│ └─ init.sql # Initial MySQL setup


---

## 🖥 Servers

| Role      | Server IP        | Purpose                       |
|-----------|-----------------|-------------------------------|
| frontend  | 43.205.145.8     | Nginx + HTML frontend         |
| backend   | 3.109.181.40     | Node.js backend + MySQL       |

---

## ⚡ Prerequisites

- **Ansible** installed on your control machine
- SSH access to both servers using a private key
- Servers running **Ubuntu 20.04+**
- Ports 80 (HTTP) and 5000 (Backend) open

---

## 📄 Inventory File (`inventory.ini`)

```ini
[frontend]
43.205.145.8 ansible_user=ubuntu ansible_ssh_private_key_file=~/.ssh/ubuntu-key.pem

[backend]
3.109.181.40 ansible_user=ubuntu ansible_ssh_private_key_file=~/.ssh/ubuntu-key.pem


Deployment Playbook (deployment.yaml)

---
- hosts: backend
  roles:
    - backend

- hosts: frontend
  roles:
    - frontend


Frontend Role

Install NGINX

Recreate /var/www/html folder

Copy index.html to /var/www/html/

Copy Nginx config frontend.conf to /etc/nginx/sites-available/

Enable site and restart Nginx



Backend Role

Install MySQL, Node.js, npm

Start MySQL service

Create database userdb and user appuser

Import initial tables from init.sql

Copy backend code backend.js

Install Node.js dependencies (express, mysql2, cors, body-parser, jsonwebtoken)

Start backend server using nohup node backend.js


How to Deploy

Clone the repository to your local machine:

git clone <your-repo-url>
cd Devops_Projects


Make sure your inventory.ini has the correct server IPs.

Run the playbook:

ansible-playbook -i inventory.ini deployment.yaml


Access the frontend via browser:

http://<frontend-server-ip>/


Frontend communicates with the backend at http://<backend-server-ip>:5000/.

⚡ Notes

If using WSL or Ubuntu 22+, you may need to adjust Python/MySQL modules.

Ensure frontend.conf and index.html exist in frontend/files/.

Ensure backend.js and init.sql exist in backend/files/.

For backend dependencies, Node.js packages are installed in /home/ubuntu/.

